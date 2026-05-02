# D8 Launch Posts — paste-ready, in your voice
# Rule: lead with the build, not the pitch. Show numbers, costs, screenshots.
# Each platform has different norms — don't cross-post the same text.

═══════════════════════════════════════════════════════════════════════
1. SHOW HN
═══════════════════════════════════════════════════════════════════════

TITLE OPTIONS (pick the one that scans best after sleeping on it):
  A) Show HN: EmotePack.ai – full Twitch emote pack in 60 seconds
  B) Show HN: I built the AI emote tool that actually ships the ZIP
  C) Show HN: AI-generated Twitch emote packs ($0.02 cost, $9 retail)

FIRST COMMENT (post immediately after submission — HN ranks by engagement):

I'm Peyton, solo dev. I run WrapsRL (AI-generated Rocket League decals,
~$215/mo MRR), and I built EmotePack.ai as a hedge after Epic's anti-cheat
update started threatening BakkesMod — the modding tool my whole pipeline
depends on.

The wedge: every other AI emote tool gives you a single PNG. Twitch wants
six emotes per Affiliate slot, in three sizes (28×28, 56×56, 112×112),
under 1MB each, transparent background, plus animated WEBP/GIF. Nobody
ships that pack. Fiverr starts at $50, takes 3-7 days. Mine takes 60s
and costs me ~$0.02/pack to produce.

Stack: Next.js 15 + Supabase + R2 + Stripe + Flux Schnell on Replicate.
Pipeline is prompt → IP-Adapter character lock → 6 expression batch →
rembg matte → sharp triple-resize → ZIP. ~75s end-to-end.

Two layers of prompt safety: a 220-entry trademark blocklist (Disney,
Pokemon, Marvel, etc.) plus OpenAI's omni-moderation. Twitch shipped
their own AI emote tool in Nov 2024 so the ToS is settled — emotes are
allowed; the standard content rules apply.

Pricing: $9/pack one-shot, $19 bundle, $29/mo unlimited (subs ship D14),
$49/mo Pro tier with sub badges and team seats (D17).

Honest gap: animated WEBP isn't shipped yet — it's the D15 item. Static
6-pack today, animated next week. Char-consistency across the 6 emotes
is held by IP-Adapter; it's good but not perfect. I'll regen broken
packs free.

Happy to answer anything about the pipeline, costs, or why Twitch emotes
specifically vs. other AI-asset niches I researched (sim racing liveries
was the #2 candidate; happy to share why I parked it).

[link in submission]

═══════════════════════════════════════════════════════════════════════
2. r/StableDiffusion (BUILDER POST — show the pipeline)
═══════════════════════════════════════════════════════════════════════

TITLE: I built a Twitch emote pack generator with Flux Schnell + IP-Adapter
       — full pipeline + costs

BODY:

Solo dev. Spent the last 7 days shipping EmotePack.ai. Posting because
this sub helped me figure out the character-consistency problem and I
owe receipts.

PROBLEM: AI emote tools all output single PNGs. Twitch needs 6 matched
emotes per Affiliate slot, three sizes each (28/56/112), <1MB,
transparent. Single-PNG tools leave 80% of the actual job to the user.

PIPELINE:
1. User prompt → moderation gate (OpenAI omni-moderation + 220-entry
   trademark regex)
2. Reference image: 1× Flux Schnell at 1024² with style LoRA (chibi /
   pixel / 3d / noir / anime presets)
3. 6 expressions in parallel: Flux Schnell + IP-Adapter (ref) + locked
   seed + expression suffix tokens (LOVE/RAGE/CRY/POG/THINK/SIP)
4. rembg (briaai/RMBG-1.4) for transparent matte
5. sharp lanczos3 → 112/56/28 PNG
6. Archiver → ZIP + manifest.json
7. R2 signed URL, 7-day expiry

COSTS (per 6-pack):
  Flux Schnell × 7 (1 ref + 6 expr) ≈ $0.021 on Replicate
  rembg + sharp ≈ ~$0 (CPU)
  Storage + bandwidth ≈ negligible
  Total ≈ $0.025
  Retail: $9

CHAR-CONSISTENCY: IP-Adapter at strength 0.8 + locked seed across the
6 expressions held character better than I expected. Failure mode is
expression bleed (the SIP emote sometimes inherits the LOVE pose).
Negative prompt with explicit pose tokens fixed most of it.

OPEN QUESTIONS for the sub:
- Anyone running Flux Dev for emotes and seeing it worth the 8x cost?
- Best practices for animated-WEBP gen? Currently planning ping-pong
  tween between 2 expression frames at 12fps — feels lazy but cheap.
- LoRA recs for "stickerish chunky-outline" style? My current chibi
  LoRA is OK but not crisp.

Code is closed but happy to talk pipeline specifics. Live tool:
[link]

═══════════════════════════════════════════════════════════════════════
3. r/Twitch (BUYER POST — different sub, different tone)
═══════════════════════════════════════════════════════════════════════

TITLE: Built a tool that generates a full 6-emote pack in 60 seconds —
       free pack for the first 50 Affiliates testing it

BODY:

Hey r/Twitch — solo dev here. I got tired of seeing Affiliates either
paying $50-300 on Fiverr or rolling default emotes for months because
the cost stings.

So I built EmotePack.ai. You type a prompt, pick 6 expressions, and 60
seconds later you get a ZIP with all three Twitch sizes (28/56/112),
transparent PNGs, ready to upload to your Affiliate dashboard.

Standard pricing is $9/pack but the first 50 Affiliates from this sub
get a free pack to test. Drop your channel below or DM — I'll send
codes manually so I can watch for issues.

What I want in return: an honest review. If it sucks, say so. I'd
rather know now than ship a bad tool.

Quick FAQ:
- Twitch ToS: yes, AI emotes are allowed. Twitch shipped their own
  AI emote generator in Nov 2024.
- IP: I block prompts with trademarks (Disney/Pokemon/etc) so you
  don't get banned. Use original characters.
- Animated: ships next week (currently static only — I'd rather ship
  now and be honest than fake the demo).
- Refunds: I'll regen any broken pack for free.

Link: [drop link]

— Peyton (also run WrapsRL — Rocket League decal generator — if you
recognize the name)

═══════════════════════════════════════════════════════════════════════
4. r/StreamerSquad / r/Twitchstreamers / r/Kick_Streaming (variants)
═══════════════════════════════════════════════════════════════════════

Use the r/Twitch post above with these tweaks per sub:

- r/Twitchstreamers: same as r/Twitch but lead with "small streamer
  here" — that sub has a strong "we vs the partners" vibe.
- r/Kick_Streaming: replace "Twitch Affiliate" with "Kick streamer";
  emphasize the WEBP exports work on Kick too (no platform lock-in).
- r/streaming: more general, soften the Affiliate framing — "any
  streamer" instead.

DO NOT cross-post identical text. Mods will flag and shadowban. Wait
24 hours between subs.

═══════════════════════════════════════════════════════════════════════
5. X / TWITTER LAUNCH THREAD
═══════════════════════════════════════════════════════════════════════

Tweet 1 (hook):
i built an ai tool that generates a full twitch emote pack in 60
seconds. 6 emotes × 3 sizes × transparent png × zip. ready to upload.

it costs me $0.02 to make. costs you $9. fiverr starts at $50.

emotepack.ai → 🧵

Tweet 2:
the gap: every other ai emote tool gives you a single png. twitch
needs 6 emotes, three sizes (28/56/112), under 1mb, transparent bg.
nobody else ships the pack.

we ship the pack.

[image: 6-emote grid sample]

Tweet 3:
stack: next.js + supabase + r2 + stripe + flux schnell.
pipeline: prompt → ip-adapter character lock → 6 expressions →
rembg matte → sharp resize → zip. ~75s end-to-end.

solo dev. 7-day sprint. live now.

Tweet 4:
12 hand-tuned style presets: chibi cat, rage goblin, cyber fox, gym
dad, noir detective, kawaii ghost, doom knight, vaporwave bust,
cowboy frog, medieval scribe, cyberpunk hacker, chibi shiba.

all original characters. trademark-blocking gate baked in.

Tweet 5 (close):
$9 a pack. $29/mo unlimited (ships d14). $49/mo pro w/ sub badges
(d17).

first 50 affiliates from this thread get a pack free. quote-tweet
your channel. i send codes manually.

[link]

THREAD POSTING:
- Post all 5 in succession (X gives a small boost to threads)
- Pin it for 7 days
- Quote-tweet @zachbussey / streamer marketing accounts asking
  "thoughts?" — they were the original demand signal
- Reply to your own thread Day 2 with "12 packs sold, here's what
  worked / broke" → signals momentum

═══════════════════════════════════════════════════════════════════════
6. TIKTOK SCRIPT (record D8 morning, post by noon)
═══════════════════════════════════════════════════════════════════════

Format: 25-30s screen recording with face-cam corner. Caption big
white sans-serif.

[0-3s] Hook on screen: "every twitch streamer wastes $50+ on this"
       Voiceover: "every twitch streamer wastes $50 to $300 on emote
       commissions. i built a tool that does it in 60 seconds."

[3-10s] Screen recording: type a prompt ("space cat astronaut")
        Voiceover: "type the prompt. pick six expressions. that's it."

[10-20s] Time-lapse the generation, show the 6-emote grid result
         Voiceover: "60 seconds later. six emotes. three twitch sizes.
         transparent. zipped. ready to upload."

[20-25s] Show the actual Twitch dashboard upload working
         Voiceover: "drag the zip into twitch dashboard. done."

[25-30s] CTA: "$9 a pack. emotepack.ai. link in bio."

CAPTION: ai twitch emote generator that actually ships the full pack.
         link in bio. #twitch #twitchstreamer #twitchemotes #streamersetup
         #aiart #kickstreamer

POSTING CADENCE: 1 video/day for 14 days. Different prompt + different
style each time. The volume IS the strategy on TikTok — one will hit.

═══════════════════════════════════════════════════════════════════════
7. PRODUCT HUNT (DEFER TO D14, NOT D8)
═══════════════════════════════════════════════════════════════════════

Don't burn your PH launch on D8 with a half-built product. Wait until
animated WEBP ships (D15) and subs are live (D14). PH only works once
per product — make it count.

Target launch date: D17-D21 window.
Tagline: "Full Twitch emote packs in 60 seconds, AI-generated."
First comment: same shape as Show HN but warmer / less technical.

═══════════════════════════════════════════════════════════════════════
DO-NOT-POST LIST (resist these — they kill momentum)
═══════════════════════════════════════════════════════════════════════
- IndieHackers launch on D8 (wait until you have $100/wk to post)
- "AI startup" Discords (low-quality engagement, no streamers there)
- LinkedIn (not a streamer audience, will feel performative)
- r/SideProject (decent engagement but no buyers — defer)
- BetaList (irrelevant — you're not in beta, you're shipping)

═══════════════════════════════════════════════════════════════════════
LAUNCH-MORNING ORDER OF OPERATIONS (D8)
═══════════════════════════════════════════════════════════════════════
06:00 — coffee, deep breath, check site is up + Stripe is live
07:00 — post Show HN (US morning gets best HN traction)
07:15 — post X thread, pin it
08:00 — post r/StableDiffusion
10:00 — post r/Twitch (avoid same hour as r/SD — algorithm dilution)
12:00 — post first TikTok
14:00 — post r/Twitchstreamers
16:00 — start cold-DM batch (20 streamers, Version A template)
20:00 — post r/Kick_Streaming
22:00 — review numbers, log waitlist→buyer conversion in a sheet

If by 22:00 you have < 3 paid: don't panic, the long tail is days 9-14.
If by 22:00 you have 0 waitlist signups: something's broken — check
analytics, check the form, check Stripe.
