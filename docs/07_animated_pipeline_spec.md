# Animated Emote Pipeline — D15 Build Spec
# The single biggest competitive moat: Twitch's own AI emote generator
# (Nov 2024) outputs STATIC only. Animated WEBP is the differentiator.
# Also the upsell mechanic: animated = sub tier ($29+/mo).

═══════════════════════════════════════════════════════════════════════
WHY ANIMATED MATTERS (commercial framing, not just feature creep)
═══════════════════════════════════════════════════════════════════════

- Twitch animated emote slots are gated to higher Affiliate/Partner tiers
  → buyer is more committed, higher willingness-to-pay
- Fiverr animated emote gigs charge 2-3x static ($30-150 vs $10-60)
- Twitch native AI emote tool: STATIC ONLY → clean wedge
- Static-only competitors (NightCafe, Pixa, CapCut): all static
- Animated drives sub conversion: "static is $9/pack, animated requires
  unlimited tier" → forces $29/mo upgrade

PRICING UNLOCK (revise launch tiers):
  static one-pack:    $9     unchanged
  bundle (3 packs):   $19    unchanged
  unlimited static:   $19/mo (drop from $29 — was overpriced for static)
  animated unlimited: $29/mo NEW — main upsell
  affiliate pro:      $49/mo +badges +team seats +priority

═══════════════════════════════════════════════════════════════════════
TWITCH ANIMATED EMOTE SPEC (hard constraints — fail closed)
═══════════════════════════════════════════════════════════════════════

(source: help.twitch.tv/s/article/emote-guidelines)

Format:        WEBP (preferred) or GIF
Sizes:         112×112, 56×56, 28×28 (same triplet as static)
File size:     ≤ 1 MB at 112×112 (HARD), ≤ 256 KB at 56, ≤ 64 KB at 28
Frame count:   ≤ 60 frames
Loop:          must loop
Flash limit:   ≤ 3 flashes/sec (epilepsy guideline — enforce in code)
Transparency:  required, alpha channel preserved across all frames
Codec:         WEBP preferred (smaller, supports alpha better than GIF)

Discord/Kick: same WEBP works. Discord max 256KB at any size; if user
selects "Discord export" we re-encode harder (lower quality / fewer
frames) into a separate output.

═══════════════════════════════════════════════════════════════════════
THREE TIERS OF ANIMATION (ship in this order)
═══════════════════════════════════════════════════════════════════════

TIER 1 — PING-PONG (D15, ship first)
  Frames: 2 keyframes (e.g., LOVE_neutral + LOVE_blush)
  Method: tween between them with linear interpolation, ping-pong loop
  Frame count: 8-12 total frames at 12fps (1s loop)
  Cost: $0.04/pack additional (2 keyframes × 6 emotes × $0.003)
  Quality: 7/10 — feels animated, occasional uncanny tween artifacts
  Use: default for all 6 emotes in a pack

TIER 2 — KEYFRAME-GENERATED (D17)
  Frames: 4 keyframes per emote, gen'd via Flux with progressive prompts
    e.g., LOVE: 1) neutral cat 2) hearts appearing in eyes 3) hearts
                full size 4) hearts pulsing larger
  Method: Generate 4 frames with character lock + scene-progression
    prompts → tween 2-3 inbetweens between each → 12-16 frame loop
  Cost: $0.12/pack additional
  Quality: 8.5/10 — actually animated, not just face-morphing
  Use: $29 tier default

TIER 3 — IMAGE-TO-VIDEO (D20+, exploratory)
  Method: Use Kling 1.6 / Runway Gen-3 image-to-video on the static
    emote → extract 24 frames → loop-edit → re-quantize to WEBP
  Cost: $0.10-0.30/pack additional (Kling cheapest at $0.10/5s)
  Quality: 9/10 — actual motion, not just morphs
  Risk: I2V models are unpredictable on transparent bg + cartoon style;
    needs heavy QA. Don't ship this until you've burned 50 test gens
    and confirmed >70% acceptable rate.
  Use: $49 Pro tier flagship feature

═══════════════════════════════════════════════════════════════════════
TIER 1 PIPELINE (ship D15 — exact technical sequence)
═══════════════════════════════════════════════════════════════════════

per emote, given a static 1024² PNG `frame_a.png` and a derivative pose:

1. Generate frame_b
   - Same Flux Schnell call, same seed, same IP-Adapter ref
   - Suffix prompt with the "alt pose" — small variation only
     (LOVE → eyes_more_squinted, blush_brighter)
   - Don't change character framing or scale (kills tween)

2. Align
   - Use ECC alignment (OpenCV) or simple feature-match to register
     frame_b onto frame_a's center of mass
   - If misalignment > 8px, re-gen frame_b once. Then accept.

3. Matte both frames
   - rembg on frame_a and frame_b separately
   - Verify alpha channel non-empty on both

4. Tween (CPU)
   - 4 inbetween frames between A→B (linear blend on RGBA)
   - 4 inbetween frames B→A (ping-pong return)
   - Total: A + 4 in + B + 4 in = 10 frames
   - 12fps → ~0.83s loop (under 1s feels snappy)

5. Resize triplet
   - For each of 10 frames: sharp lanczos3 → 112/56/28
   - Three frame-stacks per emote

6. Encode WEBP
   - Library: sharp (Node) with libwebp 1.3+ — supports animated WEBP
   - Quality: start at q=80, binary-search down if file > 1MB
   - Loop count: 0 (infinite)
   - Frame durations: 83ms × 10 frames
   - Disposal method: "background" (clean alpha each frame)

7. Encode GIF (fallback)
   - Library: gifenc or gifski (better quality)
   - Palette: per-frame quantization, 256 colors max, dithering on
   - GIFs will be 2-3x larger than WEBP — that's fine, fallback only
   - If 112×112 GIF > 1MB after encode: drop to 8 frames or kill alpha
     (last resort: solid bg, but flag to user)

8. Flash-rate guard (HARD requirement, ToS)
   - Detect average luminance per frame
   - If max(Δ luminance) > 50% across consecutive frames AND happens
     more than 3x/sec: REJECT, regenerate frame_b with smaller delta
   - Log rejected attempts; if same emote fails 3x → fall back to
     static-only for that emote and refund 10% of pack price

9. Bundle
   - Add to ZIP: animated/ subdir with:
     - {expression}_112.webp + .gif
     - {expression}_56.webp + .gif
     - {expression}_28.webp + .gif
   - Plus the static/ subdir from base pipeline
   - Manifest.json declares both sets

═══════════════════════════════════════════════════════════════════════
COST + LATENCY MATH (Tier 1, full 6-emote animated pack)
═══════════════════════════════════════════════════════════════════════

Static base:   1 ref + 6 expr × Flux Schnell @ $0.003 = $0.021
Animation:     6 alt-poses × Flux Schnell @ $0.003   = $0.018
rembg:         13 calls × CPU                         = ~$0
Tween + encode: CPU only                              = ~$0
Total compute:                                        = $0.039

Retail margin:
  $29/mo unlimited, assume 8 packs/mo avg = 8 × $0.039 = $0.31 cost
  Margin per sub: ~98%

  $9 one-shot animated: cost $0.039, margin 99%
  But don't sell animated one-shot — force the $29 sub.
  Animated must be sub-only to drive recurring revenue.

Latency:
  Static base:  ~75s (existing budget)
  +6 alt-pose gens (parallel): +20s
  +rembg + tween + encode:     +15s
  Total:                        ~110s ("ships in 2 minutes")

  Acceptable. UI shows progress: "generating 12 frames...",
  "encoding animated webp...", "packaging zip..."

═══════════════════════════════════════════════════════════════════════
EDGE CASES + FAILURE MODES (ranked by likelihood)
═══════════════════════════════════════════════════════════════════════

1. WEBP > 1MB at 112×112
   Solution: drop quality to q=60. If still over: drop to 8 frames.
   If still over: warn user, deliver as 6-frame "minimal animation."
   Never silently ship a >1MB file — Twitch rejects.

2. Tween artifacts (ghosting, double-faces)
   Solution: ECC alignment is the moat. Misaligned tweens look cursed.
   If alignment fails: skip animation for that emote, deliver static.

3. Character drift between frame_a and frame_b
   Solution: IP-Adapter strength up to 0.9 for animation pairs (vs 0.8
   for static pack). Locked seed. Suffix tokens minimal — only the
   pose delta, not new descriptors.

4. Flash detection false positives on intentional "blink" animations
   Solution: blink frames (eyes closed) are short — 1-2 frames out of
   10 — under the 3 flashes/sec limit. Whitelist patterns matching
   "<2 frame eyes-closed sequence."

5. Transparent-bg loss after WEBP encode
   Solution: confirm libwebp built with alpha support (sharp ≥0.32
   does this by default). Test once on D15 with a hand-built sample;
   if alpha is gone, swap to imagemagick-based encoder.

6. GIF palette banding on smooth gradients
   Solution: Floyd-Steinberg dithering on. Accept some noise. GIF is
   the legacy fallback — most 2026 platforms accept WEBP.

═══════════════════════════════════════════════════════════════════════
DATA MODEL ADDITIONS
═══════════════════════════════════════════════════════════════════════

emotes table (extend):
  + animated_webp_112_url       text
  + animated_webp_56_url        text
  + animated_webp_28_url        text
  + animated_gif_112_url        text
  + animated_gif_56_url         text
  + animated_gif_28_url         text
  + animation_tier              int   -- 1, 2, or 3
  + frame_count                 int
  + loop_duration_ms            int
  + alt_pose_seed               bigint
  + flash_check_passed          boolean

generations table (extend):
  + animation_cost_usd          numeric(10,4)
  + animation_latency_ms        int
  + animation_failed_reason     text   -- null if success

═══════════════════════════════════════════════════════════════════════
LAUNCH-DAY PROMOTION (D15 → push to existing waitlist + buyers)
═══════════════════════════════════════════════════════════════════════

Email to all D8-D14 buyers:
  subject: animated emotes ship today — your pack just got upgraded
  body: "you bought a static pack. log in, click 'upgrade to animated,'
         we'll regenerate your 6 emotes with motion for free. one-time
         gift to first 50 customers. after that it's $29/mo."

Email to waitlist non-converters:
  subject: animated twitch emotes — 60s, no fiverr
  body: "static was the appetizer. animated 6-pack now shipping at
         $29/mo unlimited. first month $14.99 if you sign up by friday."

X / Reddit follow-up:
  "shipped animated emotes on d15. here's a 6-pack rage goblin set
   side-by-side static vs animated. cost me $0.04 to make."
  [attach animated demo grid]

═══════════════════════════════════════════════════════════════════════
ROLLOUT GATE (do not ship if any of these fail)
═══════════════════════════════════════════════════════════════════════

[ ] 5 hand-tested animated packs uploaded to a real Twitch Affiliate
    dashboard. All 5 pass review.
[ ] Average WEBP size at 112×112 < 800KB (200KB headroom on Twitch's
    1MB cap)
[ ] Flash detector tested against a known-bad emote (rapid color
    flicker) and correctly rejects
[ ] Static pipeline still works (no regression — animated pipeline is
    additive only, not a swap)
[ ] $29/mo Stripe SKU live + tested with real card + webhook firing
    + animated-tier flag flipping in Supabase

If any fail → ship Tier 1 in "beta" tag, half-price first month, hold
the press release until clean.

═══════════════════════════════════════════════════════════════════════
DEFER PAST D21 (do not let scope creep eat the $100/wk floor)
═══════════════════════════════════════════════════════════════════════

- Tier 3 image-to-video (Kling/Runway) — too expensive, too unstable
  for v1. Revisit when MRR > $1k.
- Sound emote support (Twitch added Nov 2025?) — separate spec, not
  this sprint.
- Custom frame-by-frame editor (let user redraw a frame) — UX rabbit
  hole. Ship power-user later.
- Bulk re-animate of old static packs — write the script as one-off,
  don't build a UI.
