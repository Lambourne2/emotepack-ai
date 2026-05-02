# EmotePack.ai — Build Spec v1 (D4–D7 sprint)
# Locked scope. Say no to everything else. Animated GIF/WEBP defers to D15.

────────────────────────────────────────────────────────
ARCHITECTURE
────────────────────────────────────────────────────────
frontend:    Next.js 15 (existing wrapsrl stack) — /generate, /pricing, /pack/[id]
auth:        Supabase email + Google
db:          Supabase (users, packs, generations, credits)
storage:     R2 (1 bucket: emotepack-packs/{user_id}/{pack_id}/...)
payments:    Stripe — one-shot $9/$19 first; sub tiers $29/$49 by D14
queue:       Supabase pg-boss OR a single Vercel-Cron-pulled worker on Railway

────────────────────────────────────────────────────────
GENERATION PIPELINE (one pack = 6 emotes)
────────────────────────────────────────────────────────
inputs:  style_preset, character_prompt, expressions[6]
1. moderation gate
   → OpenAI moderation API on character_prompt
   → block-list scan: top 200 trademarks (Disney, Pokemon, Marvel, Twitch
     global emote names, real-celeb names) — local regex, fail closed
2. character lock (one ref image)
   → 1× SDXL/Flux gen at 1024² with character_prompt + style_preset LoRA
   → save as ref.png, this defines the character
3. expression batch (6× parallel)
   → Flux Schnell or SDXL Turbo + IP-Adapter (ref.png) + expression suffix
   → seed locked, only expression token varies
   → output: 1024² PNG each
4. matte
   → rembg (u2net or briaai/RMBG-1.4) → transparent PNG
   → margin trim to 90% bbox, recenter on transparent canvas
5. resize triplet
   → sharp: lanczos3 → 112/56/28 PNG, sRGB, no metadata strip warnings
   → enforce <1MB each (Twitch hard cap)
6. zip
   → archiver: pack/{slug}_{112,56,28}.png + manifest.json
7. deliver
   → R2 signed URL, 7-day expiry, regen on demand

────────────────────────────────────────────────────────
COST + LATENCY BUDGET
────────────────────────────────────────────────────────
target unit cost  ≤ $0.15/pack (margin = $9 - $0.15 - stripe fee ≈ 91%)
target latency    ≤ 75s end-to-end (sell "60 seconds" but ship 75)

model option A (cheapest):  Flux Schnell via Replicate ~$0.003/img × 7 = $0.021
model option B (quality):   Flux Dev via fal.ai ~$0.025/img × 7 = $0.175  ← over budget
model option C (fallback):  SDXL Turbo on Modal serverless gpu, batched, ~$0.05/pack

Decision rule: ship A. If quality complaints in 3+ refunds → upgrade to B and
raise price to $12/pack.

rembg:    free, runs on same Modal worker, ~2s/image
sharp:    free, ~200ms/image
total CPU side: ~5s overhead per pack

────────────────────────────────────────────────────────
DATA MODEL
────────────────────────────────────────────────────────
users(id, email, credits_remaining, sub_tier, sub_renews_at)
packs(id, user_id, slug, character_prompt, style_preset, status,
      created_at, zip_url, ref_image_url)
emotes(id, pack_id, expression, png_1024_url, png_112_url, png_56_url,
       png_28_url, seed, prompt)
generations(id, pack_id, model, cost_usd, latency_ms, error)
purchases(id, user_id, stripe_session, amount_usd, type)  -- type: pack|bundle|sub

────────────────────────────────────────────────────────
KILL CRITERIA (intra-sprint)
────────────────────────────────────────────────────────
D5 EOD: if Flux Schnell character consistency <70% (eyeball test on 20 packs)
        → swap to Flux Dev + raise price to $12. Don't ship a broken hero.
D6 EOD: if unit cost >$0.30/pack → batch to Modal A100 cold-start, accept +30s
        latency, hit margin.
D7 EOD: if ZIP/Twitch upload test fails on a real Affiliate dashboard
        → STOP. Fix before launch. This is the ship-blocker.

────────────────────────────────────────────────────────
DEFERRED (do NOT build before D14)
────────────────────────────────────────────────────────
- animated webp/gif (D15)
- sub badges 18/36/72 (D17)
- team seats (D18)
- multi-character "lore packs" (post-launch)
- API access (post-launch)
- watermarking (post-launch — paid users get clean by default)
- non-English UI
- mobile generation flow (mobile = waitlist + view only, generate on desktop)

────────────────────────────────────────────────────────
LAUNCH-DAY CHECKLIST (D8 morning)
────────────────────────────────────────────────────────
[ ] 20 sample packs pre-generated and live
[ ] Stripe live mode, $9 + $19 SKUs tested with real card
[ ] Refund flow tested (1 click in admin)
[ ] Moderation gate tested on 5 known-bad prompts (mickey mouse, etc.)
[ ] Twitch upload test: 1 generated pack uploaded to a real Affiliate
    account and approved. Screenshot saved as proof.
[ ] R2 signed URLs not leaking across users
[ ] Sentry / log drain on generation worker
[ ] /generate works on mobile Safari (view-only is fine, but no JS errors)
