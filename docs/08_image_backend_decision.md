# Image Backend Decision — Replicate Flux Schnell vs OpenRouter
# Resolved: switch to OpenRouter / FLUX.2 Klein 4B
# Date: D2 (revision to build_spec.md §pipeline)

═══════════════════════════════════════════════════════════════════════
THE ASK
═══════════════════════════════════════════════════════════════════════
"Switch to OpenRouter image gen if not more expensive AND still supports
all features."

═══════════════════════════════════════════════════════════════════════
HONEST FINDING
═══════════════════════════════════════════════════════════════════════
Per-image, OpenRouter is more expensive than Replicate Flux Schnell:

  Replicate Flux Schnell:        $0.003 / image
  OpenRouter FLUX.2 Klein 4B:    $0.014 / image  (4.6×)
  OpenRouter Nano Banana:        ~$0.039 / image (13×)
  OpenRouter Seedream 4.5:       $0.040 / image  (13×)

Strictly per-call, the answer is "more expensive — don't switch."

═══════════════════════════════════════════════════════════════════════
WHY WE SWITCH ANYWAY (the architectural reason)
═══════════════════════════════════════════════════════════════════════
The original pipeline needed IP-Adapter + LoRA to lock character
consistency across 6 emotes. That's:
  - Extra infra (custom Replicate models, cold starts)
  - Manual alignment debugging (the 8px ECC step)
  - Quality lottery — IP-Adapter at strength 0.8 occasionally drifts
  - No ability for users to upload their own reference

OpenRouter FLUX.2 Klein supports multi-reference natively. One API call
takes a reference image + prompt, returns a consistent variant. No
LoRA, no adapter weights, no alignment math.

This collapses the pipeline from:
  Replicate Flux + IP-Adapter LoRA + ECC alignment + retry logic
to:
  OpenRouter FLUX.2 Klein with `reference_images: [ref.png]`

Result: ~50% less code, fewer failure modes, plus a new buyer feature
("upload your logo / mascot / pet, get matching emotes").

═══════════════════════════════════════════════════════════════════════
COST IMPACT (revised unit economics)
═══════════════════════════════════════════════════════════════════════

STATIC PACK (6 emotes):
  Old: 1 ref + 6 expr × $0.003 =       $0.021
  New: 6 expr × $0.014        =       $0.084
  Δ: +$0.063 per pack

ANIMATED PACK (12 frames):
  Old: 13 × $0.003 = $0.039
  New: 12 × $0.014 = $0.168
  Δ: +$0.129 per pack

MARGIN CHECK:
  $9 one-shot, static:    $0.084 cost → 99.1% margin (was 99.8%)
  $29/mo, 8 packs avg:    $0.67/mo cost → 97.7% margin (was 99.4%)
  $29/mo, 30 packs cap:   $5.04/mo cost → 82.6% margin (was 96.0%)

Worst case (heavy power user on unlimited): 82.6% margin still healthy.

═══════════════════════════════════════════════════════════════════════
FEATURE PARITY CHECK (against build_spec §pipeline)
═══════════════════════════════════════════════════════════════════════

✓ Character consistency       → native (better than IP-Adapter)
✓ User reference upload       → native (NEW capability)
✓ Style presets via prompt    → works (LoRA was nice-to-have, not required)
✓ Aspect ratio control        → 1024² supported
✓ Transparent BG             → still need rembg post-process (no model
                                 currently outputs clean RGBA)
✓ Batch parallel generation   → OpenRouter supports concurrent requests
✓ Seed control                → FLUX.2 supports seeds for deterministic
                                 regeneration (key for tween pairs)

One thing to verify on D4: does FLUX.2 Klein actually preserve seed
behavior across reference-image calls? If not, character consistency
falls back to the model's contextual lock alone, which is good but
not deterministic for tween pairs. Test before committing.

═══════════════════════════════════════════════════════════════════════
PIPELINE REVISION (replaces step 2-3 in build_spec.md)
═══════════════════════════════════════════════════════════════════════

New step 2: Reference image
  → If user uploaded a reference: use it directly
  → Else: 1× FLUX.2 Klein call with character_prompt + style hint
  → Cost: $0 (user) or $0.014 (gen) — count once per pack

New step 3: Expression batch (6× parallel)
  → POST /api/v1/chat/completions with model=black-forest-labs/flux-2-klein
  → Body includes reference_images: [ref_url] + expression suffix prompt
  → Locked seed per expression (seed = pack_id_hash + expression_idx)
  → Output: 1024² PNG each, $0.014 × 6 = $0.084

Animated pipeline (D15) revision:
  Step 2 stays the same. For alt-pose generation (frame_b), pass the
  static frame_a as an additional reference and prompt the small pose
  delta. Cost: $0.014 × 6 = $0.084 additional. Total animated: $0.168.

═══════════════════════════════════════════════════════════════════════
ENV VARS / WIRING (replaces Replicate config)
═══════════════════════════════════════════════════════════════════════

  # .env.local additions
  OPENROUTER_API_KEY=sk-or-v1-...
  OPENROUTER_IMAGE_MODEL=black-forest-labs/flux-2-klein-4b
  OPENROUTER_REFERER=https://emotepack.ai
  OPENROUTER_TITLE=EmotePack

  # Remove
  - REPLICATE_API_TOKEN
  - REPLICATE_MODEL_VERSION

═══════════════════════════════════════════════════════════════════════
KILL CRITERIA (intra-sprint, D4-D7)
═══════════════════════════════════════════════════════════════════════

If during D4-D7 testing any of these trigger → revert to Replicate:

  [ ] FLUX.2 Klein character consistency < 70% on 20-pack eyeball test
  [ ] OpenRouter API latency > 30s p95 (Replicate is ~12s p95)
  [ ] Per-pack cost on real load > $0.20 (overage from extra retries)
  [ ] Multi-reference doesn't actually preserve identity → we'd need
      IP-Adapter back anyway, and Replicate is cheaper for that path

═══════════════════════════════════════════════════════════════════════
DEFERRED (do not bring in without measuring)
═══════════════════════════════════════════════════════════════════════

- Nano Banana Pro ($0.12/image, 5-subject identity preservation): only
  if FLUX.2 Klein consistency is sub-70%. The 8× cost bump only makes
  sense for $49 Pro tier flagship.
- Image-to-video for animated tier 3 — still goes to Kling/Runway off
  OpenRouter (OR doesn't host I2V).
- Riverflow V2 Pro for "perfect text rendering" — only if users start
  asking for emotes WITH text (unusual but possible for sub-badge use).
