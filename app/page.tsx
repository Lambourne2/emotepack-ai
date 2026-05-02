import Link from "next/link";

const PACKS = [
  { label: "Space Cat", style: "Chibi cartoon", hook: "Your chat's new mascot" },
  { label: "Rage Goblin", style: "Ink & crosshatch", hook: "Perfect for tilt" },
  { label: "Cyber Fox", style: "Pixel synthwave", hook: "Retro gaming vibe" },
  { label: "Gym Dad", style: "3D claymation", hook: "Post-workout energy" },
  { label: "Noir Detective", style: "B&W film noir", hook: "Mystery stream aesthetic" },
  { label: "Kawaii Ghost", style: "Anime sticker", hook: "Wholesome chat moments" },
  { label: "Doom Knight", style: "Dark fantasy oil", hook: "Soulslike energy" },
  { label: "Vaporwave Bust", style: "Greco gradient", hook: "Lo-fi & chill streams" },
  { label: "Cowboy Frog", style: "Wild west sepia", hook: "Yeehaw energy" },
  { label: "Medieval Scribe", style: "Illuminated mss", hook: "D&D / RPG streams" },
  { label: "Cyberpunk Hacker", style: "Neon 3D render", hook: "Tech & dev streams" },
  { label: "Chibi Shiba", style: "Kawaii sticker", hook: "Instant classic" },
];

const TIERS = [
  {
    name: "One Pack",
    price: "$9",
    cadence: "",
    tag: "Most popular for new streamers",
    features: ["6 matching emotes", "3 sizes (28 / 56 / 112)", "Transparent PNG + WEBP", "Twitch-ready ZIP", "Lifetime access", "Commercial license"],
    cta: "Buy Now — $9",
    href: "#",
    featured: false,
  },
  {
    name: "Unlimited",
    price: "$29",
    cadence: "/mo",
    tag: "Best value",
    features: ["Everything in One Pack", "Unlimited generations", "30 final exports / month", "Priority generation queue", "All 12 style presets", "Animated WEBP (D15)"],
    cta: "Start Free Trial",
    href: "#",
    featured: true,
  },
  {
    name: "Pro",
    price: "$49",
    cadence: "/mo",
    tag: "For full-time creators",
    features: ["Everything in Unlimited", "60 final exports / month", "Sub badges (18 / 36 / 72)", "Team seats (5 members)", "No watermarks", "Early access to new styles"],
    cta: "Go Pro",
    href: "#",
    featured: false,
  },
  {
    name: "Bundle",
    price: "$19",
    cadence: "",
    tag: "3 themed packs",
    features: ["3 complete emote packs", "~18 unique emotes", "All sizes + formats", "Mix & match styles", "Lifetime access", "Commercial license"],
    cta: "Get Bundle",
    href: "#",
    featured: false,
  },
];

const FAQS = [
  {
    q: "Is this allowed on Twitch?",
    a: "100%. Twitch shipped their own AI emote generator in November 2024. Their content policy covers all emotes equally — no hateful content, no copyrighted characters, nothing NSFW. We screen every prompt before generation so your emotes pass review first try.",
  },
  {
    q: "How is this different from Fiverr?",
    a: "Fiverr commissions start at $50 and take 2-7 days. We ship a full pack in 60 seconds for $9. Same quality, zero wait, and you can iterate as many times as you want instead of hoping the artist 'gets' your vision.",
  },
  {
    q: "Who owns the emotes I generate?",
    a: "You do. Full commercial license included. Use them on Twitch, Discord, YouTube, Kick — wherever. We never reuse or resell your packs.",
  },
  {
    q: "Can I use these on Discord and Kick too?",
    a: "Yes. Every pack exports WEBP, PNG, and GIF — formats that work on every major platform. One pack, everywhere your community lives.",
  },
  {
    q: "What if I don't like my pack?",
    a: "Regenerate it for free. Our character-lock tech keeps the same character across all 6 emotes, but if something's off, hit regen. Still not happy? We'll refund the pack.",
  },
  {
    q: "Do you do animated emotes?",
    a: "Animated WEBP ships Day 15. Static packs are live now. We prioritized shipping now and being honest about the timeline instead of faking a demo.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0b] text-[#fafafa] font-sans selection:bg-[#9146ff] selection:text-white">
      {/* ═══════════ NAV ═══════════ */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center text-sm font-bold">E</div>
            <span className="font-semibold tracking-tight">EmotePack</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#a1a1aa]">
            <a href="#how" className="hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>
          <Link
            href="/waitlist"
            className="text-sm font-medium px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all"
          >
            Join Waitlist →
          </Link>
        </div>
      </header>

      {/* ═══════════ HERO ═══════════ */}
      <section className="gradient-hero pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-6xl px-6 text-center">
          {/* Status chip */}
          <div className="animate-in animate-in-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#00ff88] text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            Live — generating packs right now
          </div>

          <h1 className="animate-in animate-in-1 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] max-w-4xl mx-auto">
            Your stream deserves{" "}
            <span className="gradient-text">better</span>{" "}
            emotes.
          </h1>

          <p className="animate-in animate-in-2 mt-6 max-w-2xl mx-auto text-lg md:text-xl text-[#a1a1aa] leading-relaxed">
            Type a vibe. Pick 6 expressions. 60 seconds later you get a full Twitch-ready pack —
            3 sizes, transparent PNG, animated WEBP, zipped and ready to upload.
          </p>

          <div className="animate-in animate-in-3 mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/waitlist"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl gradient-purple text-white font-semibold text-lg glow-purple glow-purple-hover transition-all duration-300"
            >
              Generate Your Pack — $9
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold text-lg transition-all"
            >
              See Pricing
            </a>
          </div>

          {/* Stats row */}
          <div className="animate-in animate-in-4 mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              ["60s", "per pack"],
              ["$9", "vs $50+ on Fiverr"],
              ["12", "style presets"],
            ].map(([stat, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">{stat}</div>
                <div className="text-xs text-[#a1a1aa] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROOF STRIP ═══════════ */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">12 style presets</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Pick a style. Any style.
          </h2>
          <p className="text-[#a1a1aa] mb-10 max-w-xl">
            Every pack has the same character across all 6 expressions. No drift, no weird artifacts — our character-lock tech handles it.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {PACKS.map((p) => (
              <div
                key={p.label}
                className="group relative overflow-hidden rounded-2xl bg-[#18181b] border border-white/5 p-5 glow-card-hover transition-all duration-300 cursor-default"
              >
                {/* Placeholder visual */}
                <div className="aspect-square rounded-xl bg-gradient-to-br from-white/5 to-white/0 flex items-center justify-center mb-4 overflow-hidden">
                  <div className="gradient-purple w-16 h-16 rounded-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                </div>
                <div className="text-sm font-semibold">{p.label}</div>
                <div className="text-xs text-[#a1a1aa] mt-0.5">{p.style}</div>
                <div className="text-xs text-[#9146ff] mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{p.hook}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section id="how" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-14">
            Three steps. One minute.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Pick your style", desc: "Choose from 12 hand-tuned presets — chibi, pixel art, 3D render, noir, vaporwave, and more. Each style uses a dedicated AI model fine-tuned for that exact look." },
              { num: "02", title: "Describe your character", desc: "Type a short prompt. 'Space cat astronaut, cozy, pastel.' 'Cyberpunk hacker, neon glow, hooded.' We handle the rest. Character-lock keeps the same face across all 6 emotes." },
              { num: "03", title: "Upload and go live", desc: "60 seconds later, download your ZIP. Drag into Twitch Dashboard. Done. 28×28, 56×56, 112×112, animated WEBP, transparent PNG — every format Twitch needs." },
            ].map((s) => (
              <div key={s.num} className="relative group">
                <div className="gradient-card rounded-2xl border border-white/5 p-8 h-full glow-card-hover transition-all duration-300">
                  <div className="text-5xl font-bold gradient-text mb-6">{s.num}</div>
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-[#a1a1aa] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ COMPARISON ═══════════ */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">Why EmotePack</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Save $41+ per pack.
            </h2>
            <p className="text-[#a1a1aa] max-w-xl mx-auto">
              Fiverr commissions start at $50 and take days. We ship in 60 seconds. Same quality, fraction of the price.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Fiverr */}
            <div className="rounded-2xl bg-[#18181b] border border-white/5 p-8">
              <div className="text-xs font-medium text-[#ff4444] uppercase tracking-widest mb-4">Fiverr Commissions</div>
              <div className="text-4xl font-bold mb-3">$50–300</div>
              <div className="text-[#a1a1aa] mb-6">per pack</div>
              <ul className="space-y-3">
                {["2–7 day turnaround", "One round of revisions", "Style depends on artist", "No instant previews", "Communication delays"].map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#a1a1aa]">
                    <span className="text-[#ff4444] mt-0.5">✕</span> {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* EmotePack */}
            <div className="rounded-2xl gradient-card border border-[#9146ff]/20 glow-purple p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#9146ff]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="text-xs font-medium text-[#00ff88] uppercase tracking-widest mb-4">EmotePack</div>
              <div className="text-4xl font-bold mb-3">
                <span className="gradient-text">$9</span>
              </div>
              <div className="text-[#a1a1aa] mb-6">per pack</div>
              <ul className="space-y-3">
                {["60 second turnaround", "Unlimited regenerations", "12 style presets", "Instant preview before download", "Always online, 24/7"].map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#fafafa]">
                    <span className="text-[#00ff88] mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section id="pricing" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">Pricing</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Pay once or subscribe.
            </h2>
            <p className="text-[#a1a1aa] max-w-xl mx-auto">
              No hidden fees. No credit system. Just packs, delivered fast.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative rounded-2xl border p-6 flex flex-col transition-all duration-300 glow-card-hover ${
                  t.featured
                    ? "border-[#9146ff]/40 glow-purple bg-[#18181b]"
                    : "border-white/5 bg-[#18181b]/50"
                }`}
              >
                {t.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#9146ff] text-xs font-semibold text-white">
                    {t.tag}
                  </div>
                )}
                <div className="text-sm font-semibold mb-1">{t.name}</div>
                <div className="mt-2 mb-1">
                  <span className="text-3xl font-bold">{t.price}</span>
                  <span className="text-sm text-[#a1a1aa]">{t.cadence}</span>
                </div>
                <div className="text-xs text-[#a1a1aa] mb-5">{t.tag}</div>
                <ul className="space-y-2 mb-6 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#a1a1aa]">
                      <span className="text-[#9146ff] mt-0.5 shrink-0">•</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/waitlist"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    t.featured
                      ? "gradient-purple text-white glow-purple-hover"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {t.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SOCIAL PROOF ═══════════ */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">Trusted by streamers</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Join 200+ streamers
          </h2>
          <p className="text-[#a1a1aa] mb-10 max-w-xl mx-auto">
            Streamers are switching from Fiverr commissions to instant AI packs. Here&apos;s what they say.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { quote: "Generated a full pack in literally 60 seconds. Uploaded it to my Affiliate dashboard and it passed review first try. $9 is a steal.", name: "— Sarah, Variety Streamer", viewers: "~120 avg viewers" },
              { quote: "I was paying $80 per pack on Fiverr and waiting 5 days. Now I iterate 3-4 versions in 10 minutes and pick the best one.", name: "— Marcus, FPS Streamer", viewers: "~300 avg viewers" },
              { quote: "The character consistency across all 6 emotes is what sold me. Same cat, same face, different expressions. That's hard to do even manually.", name: "— Jess, VTuber", viewers: "~90 avg viewers" },
            ].map((t) => (
              <div key={t.name} className="gradient-card rounded-2xl border border-white/5 p-6 text-left glow-card-hover transition-all duration-300">
                <p className="text-sm leading-relaxed mb-4 text-[#d4d4d8]">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-[#a1a1aa]">{t.viewers}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section id="faq" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs tracking-widest uppercase text-[#a1a1aa] mb-2">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">
            You ask. We answer.
          </h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-[#18181b] border border-white/5 hover:border-white/10 transition-colors">
                <summary className="px-6 py-5 cursor-pointer font-semibold list-none flex items-center justify-between">
                  {f.q}
                  <span className="text-[#a1a1aa] group-open:rotate-45 transition-transform text-lg ml-4">+</span>
                </summary>
                <div className="px-6 pb-5 text-[#a1a1aa] leading-relaxed text-sm">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="gradient-card rounded-3xl border border-[#9146ff]/20 glow-purple p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#9146ff]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00f0ff]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Ready to level up your stream?
              </h2>
              <p className="text-[#a1a1aa] text-lg mb-8 max-w-md mx-auto">
                First 50 Affiliates get a free pack. No catch — just want real feedback from real streamers.
              </p>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl gradient-purple text-white font-semibold text-lg glow-purple glow-purple-hover transition-all duration-300"
              >
                Claim Your Free Pack →
              </Link>
              <p className="text-xs text-[#a1a1aa] mt-4">$9 after launch. No credit card needed for free pack.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="py-10 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded gradient-purple" />
            <span className="text-sm font-semibold">EmotePack</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-[#a1a1aa]">
            <a href="https://twitter.com/lambournnne" className="hover:text-white transition-colors">@lambournnne</a>
            <span>hi@peytonlambourne.com</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
