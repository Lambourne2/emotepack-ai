# D14 PIVOT PLAN — EmotePack → SimLivery.ai
# Activation rule: trigger this plan if EOD Day 14 metrics fail.
# Author: Tweak. Read this BEFORE D14 so you don't decide under pressure.

═══════════════════════════════════════════════════════════════════════
WHEN TO PIVOT (hard numbers, not vibes)
═══════════════════════════════════════════════════════════════════════

D14 EOD checkpoint — pivot is triggered if ALL THREE are true:

  [ ] < 8 paying customers (one-shot or sub)
  [ ] < $50 cumulative revenue
  [ ] < 100 waitlist signups (signals demand isn't there at all)

If 2 of 3: stay the course, run D15-21 harder.
If 1 of 3: keep going, no question.
If 0 of 3: you're fine, hit the gas.

ALSO PIVOT IMMEDIATELY (any day, before D14) if:
  - Twitch publicly bans third-party AI emote tools
  - Stripe/payment processor freezes account over content concerns
  - 3+ trademark-complaint emails arrive in one week
  - HN/Reddit launch posts get < 5 upvotes combined (no demand signal)

═══════════════════════════════════════════════════════════════════════
WHY SIM RACING IS THE PIVOT TARGET (not a fresh start)
═══════════════════════════════════════════════════════════════════════

Phase 3 matrix scored Sim Racing 4.25 vs Emotes 4.30 — essentially tied.
The only reason Emotes won: 14-day shippability (5 vs 3). When you're
already 14 days in, the per-car UV-warp work is ~done relative to a
brand-new niche. Pivot debt is much lower from D14 than from D0.

What carries over from EmotePack work (≈70% of code):
  ✓ Next.js 15 app, auth, billing, R2 pipeline
  ✓ Stripe checkout + webhook handling
  ✓ Supabase user/credit/generation schema (just rename tables)
  ✓ Moderation gate (swap trademark list — F1 teams, Red Bull, Ferrari
    Scuderia replace Disney/Pokemon)
  ✓ Image gen pipeline (Flux Schnell + IP-Adapter)
  ✓ Domain skill: WrapsRL is literally car decals. Highest stack
    adjacency of any niche on the matrix (5/5).

What's genuinely new (the 7-day work):
  ✗ Per-car UV-warp templates (3 cars at launch — Mercedes-AMG GT3,
    Porsche 992 GT3R, NASCAR Next Gen Camaro)
  ✗ DDS export for AC/ACC, TGA export for iRacing
  ✗ Trading Paints showcase account + 20 seeded uploads
  ✗ Sponsor-logo curated library (avoid trademark landmines from
    Phase 1 IP research)

═══════════════════════════════════════════════════════════════════════
7-DAY PIVOT SPRINT (D15 → D21)
═══════════════════════════════════════════════════════════════════════

D15 — DECISION + BRAND SWITCH (4 hours, not 4 days)
- 09:00 → run the D14 checkpoint math, log it
- 10:00 → buy domain (simlivery.ai or pitlivery.gg or apexlivery.com)
- 11:00 → fork emotepack repo → simlivery, find/replace branding
- 12:00 → swap landing copy (use template below)
- 14:00 → write a single honest tweet/post on EmotePack:
  "ran the numbers at d14. tool works, audience is wrong. pivoting
   to sim racing liveries — same pipeline, higher ceiling. emotepack
   stays live as a one-shot, no more dev. refunds available."
  Don't kill EmotePack — let it run on autopilot at $9/pack. It'll
  do $20-50/mo passive and validates the pipeline still works.
- EOD → repo deployed, landing live, waitlist form working

D16 — UV TEMPLATE: CAR #1 (Mercedes-AMG GT3 Evo)
- Highest-utilization car across iRacing + ACC. Trading Paints data
  showed 3,074 races on top livery for this model.
- Capture iRacing template TGA from member.iracing.com paint resources
- Build forward-warp + inverse-warp maps in Photoshop/Affinity
- Mask non-paintable regions (windows, tires, dash, badges)
- Test: gen one livery → warp → render in iRacing → screenshot
- Goal EOD: 5 successful Mercedes liveries generated and rendered

D17 — UV TEMPLATE: CAR #2 + EXPORT PIPELINE
- Car #2: Porsche 911 GT3 R (992 spec) — second-highest GT3 utilization
- Build TGA → DDS converter (AC/ACC) using ImageMagick + DXT5
- Trading Paints upload flow tested manually (no API, drag-drop UI)
- Goal EOD: 2 cars × 5 sample liveries each = 10 demo paints live
  on a Trading Paints showcase account

D18 — UV TEMPLATE: CAR #3 + LAUNCH PREP
- Car #3: NASCAR Next Gen Camaro (oval crowd diversification)
- Curated sponsor pack: 30 fictional/safe brand logos (built fresh,
  not lifted from real F1/IndyCar teams)
- Pricing live in Stripe: $12/livery one-shot, $19/mo Hobby (10 gens),
  $39/mo Racer (50 gens, all 3 cars), $79/mo Team (unlimited, league
  pack export)
- Higher prices than EmotePack — sim racers pay $50-80/livery on
  Fiverr today. Anchor accordingly.

D19 — DISTRIBUTION DAY 1
- 09:00 → r/iRacing post (tone: "I built a tool, here are 20 sample
  liveries on Trading Paints, judge the output not the method")
- 11:00 → r/simracing post (slightly broader framing)
- 13:00 → DM 5 mid-tier sim racing YouTubers (Random Callsign,
  Dave Cam, Suellio Almeida — see distribution research from Phase 1)
  with free Team-tier code in exchange for honest review
- 15:00 → drop link in 3 LFM/SimGrid league Discords with permission
  from owners (DM owner first, never spam)
- TikTok: same 1-video/day cadence, sim racing audience is on YouTube
  more than TikTok but TikTok captures the casual converts

D20 — ITERATE BASED ON D19 SIGNAL
- If r/iRacing post hit > 100 upvotes: double down, post the
  Mercedes generation timelapse on YouTube + Twitter
- If conversion is < 1%: the issue is trust. Add a "10 free liveries
  generated this week, see them on Trading Paints" social proof block
- Add Ford Mustang NASCAR + ACC GT4 (Audi R8 LMS GT4) if there's
  bandwidth — broadens addressable cars

D21 — CHECKPOINT
Goal: $100/wk MRR floor (same as the original).
Math paths to $100/wk = $400/mo:
  Path A: 11 Hobby subs @ $19 = $209/mo + 5 one-shots/wk = $240/wk ✓
  Path B: 6 Racer subs @ $39 = $234/mo + 4 one-shots/wk = $192/wk ✓
  Path C: 2 Team subs @ $79 + 5 Hobby + 6 one-shots/wk = $354/wk ✓✓

The higher AOV ($12 vs $9, $39 vs $29) means fewer customers needed.
That's the structural advantage of the pivot.

═══════════════════════════════════════════════════════════════════════
SIMLIVERY LANDING COPY (drop-in replacement)
═══════════════════════════════════════════════════════════════════════

Eyebrow:    § 01 // SIMLIVERY
Headline:   custom liveries for iracing + acc. ai-generated. 90 seconds.
Subhead:    type a vibe. pick a car. get a Trading Paints-ready TGA +
            content manager DDS. league packs export 4 matched cars.
            no photoshop. no $300 commission. no two-week wait.

Primary CTA:   [→ generate a livery — $12]
Secondary CTA: [→ join the waitlist]

Below CTAs:
  $ mercedes-amg gt3 · porsche 992 gt3r · nascar next gen camaro
  $ iracing tga · ac/acc dds · trading paints upload-ready
  $ league pack export — 4 matched cars for your team

§ 02 // why this exists

every fiverr commission is $50 minimum, 1-7 day turnaround, and you're
hoping the painter understands what "japanese drift aesthetic with hot
pink chrome" means. trading paints has 100k+ free liveries but they're
all someone else's vibe.

we make your vibe. one prompt. one car. one click.

§ 03 // pricing

  one livery        $12     1 car · 1 design · all formats
  hobby             $19/mo  10 gens, 2 final exports
  racer             $39/mo  50 gens, 10 exports, all 3 cars
  team              $79/mo  unlimited, league pack (4 cars matched),
                            shared team palette, priority queue

═══════════════════════════════════════════════════════════════════════
SECONDARY PIVOT TARGET (if Sim Racing also fails by D21)
═══════════════════════════════════════════════════════════════════════

Don't pivot twice in 21 days — that's flailing. If SimLivery misses
its D21 floor, the move is:

  Option Z: Stop. Bank the EmotePack passive ($20-50/mo). Bank the
  WrapsRL MRR ($215/mo). Spend a week thinking instead of shipping.
  Talk to 20 actual buyers in adjacent niches before writing more
  code. The lesson would be: AI-asset-pack thesis is strong but
  niche selection needs a buyer-conversation step we skipped.

Pre-committing to "stop and think" prevents the third pivot panic
that kills most solo-dev runs. Write it down now while you're sober.

═══════════════════════════════════════════════════════════════════════
WHAT NOT TO PIVOT TO (avoidance list)
═══════════════════════════════════════════════════════════════════════

- VRChat textures: scored 3.70, real market but UV-per-base work is
  worse than per-car UV — 2-3 month build, not 7 days. Bad pivot fit.
- PNGtuber: scored 2.20, anti-AI community. Don't.
- Spotify Canvas: scored 3.00, free DistroKid bundles destroy pricing.
- "AI book covers" / "AI logo packs": saturated, no defensibility,
  no platform-spec moat (the WrapsRL formula breaks without spec).
- Anything you'd start by saying "this would be cool" instead of
  "this person has $50 in their pocket and nobody serves them."

═══════════════════════════════════════════════════════════════════════
PSYCHOLOGICAL NOTE (read this on D14 if you're tempted to skip pivot)
═══════════════════════════════════════════════════════════════════════

You will want to give EmotePack "one more week" because the code is
shipped and pivoting feels like quitting. That's sunk-cost thinking.

The kill criteria exist exactly because you set them when you were
calm. D14 you, tired and emotionally invested, is not the right
person to overrule D1 you who set the floor with cold numbers.

Three rules:
  1. If kill criteria trigger: pivot. No "one more day."
  2. If kill criteria DON'T trigger: don't pivot just because the
     pivot doc looks fun. Stay disciplined.
  3. The 23-year-old urgency line: "this is the year I advance so
     fast i'll feel like i was wasting my life for 23 years." That
     speed comes from killing dead branches fast, not from grinding
     a stalled product.
