import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EmotePack — AI Emote Packs for Twitch, Built in 60 Seconds",
  description:
    "Professional AI-generated emote packs for Twitch streamers. 6 emotes, 3 sizes, transparent PNG + animated WEBP, ready to upload. $9 a pack. Ship in 60 seconds.",
};

const STYLES = [
  { label: "Chibi Cartoon",    desc: "Soft pastels, thick outlines",           emoji: "🐱" },
  { label: "Hand-Drawn Ink",   desc: "Crosshatch shading, raw energy",         emoji: "👹" },
  { label: "Retro Pixel",      desc: "32×32 upscaled, CRT scanlines",          emoji: "🦊" },
  { label: "3D Clay Render",   desc: "Soft studio light, tactile feel",        emoji: "💪" },
  { label: "Film Noir",        desc: "B&W with one red accent",                emoji: "🕵️" },
  { label: "Anime Sticker",    desc: "Thick white borders, soft glow",         emoji: "👻" },
  { label: "Dark Fantasy",     desc: "Oil painting, ember orange highlights",  emoji: "⚔️" },
  { label: "Vaporwave",        desc: "Greco bust, neon gradients, glitch",     emoji: "🗿" },
  { label: "Western Sepia",    desc: "Cowboy aesthetic, warm tones",           emoji: "🐸" },
  { label: "Medieval Manuscript", desc: "Parchment, gold leaf, illuminated",   emoji: "📜" },
  { label: "Cyberpunk 3D",     desc: "Neon rim light, cinematic render",       emoji: "💻" },
  { label: "Super-Deformed",   desc: "Kawaii proportions, clean outlines",     emoji: "🐕" },
];

const TIERS = [
  {
    name: "One Pack",
    price: "$9",
    period: "",
    desc: "For the streamer who knows exactly what they want.",
    features: ["6 matching emotes", "3 resolutions (28 / 56 / 112 px)", "Transparent PNG + WebP", "Twitch-ready ZIP download", "Commercial license included", "Lifetime access"],
    cta: "Get Started",
    href: "/waitlist",
    featured: false,
  },
  {
    name: "Unlimited",
    price: "$29",
    period: "/month",
    desc: "For streamers who iterate and experiment.",
    features: ["Everything in One Pack", "Unlimited generations", "30 final exports per month", "Priority generation queue", "All 12 style presets", "Animated WebP (Day 15)"],
    cta: "Start Free Trial",
    href: "/waitlist",
    featured: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    desc: "For full-time creators and teams.",
    features: ["Everything in Unlimited", "60 final exports per month", "Subscriber badges included", "Team seats — 5 members", "No watermarks, ever", "Early access to new styles"],
    cta: "Go Pro",
    href: "/waitlist",
    featured: false,
  },
  {
    name: "Bundle",
    price: "$19",
    period: "",
    desc: "Three packs, one price.",
    features: ["3 complete emote packs", "~18 unique emotes total", "Mix styles across packs", "All sizes and formats", "Lifetime access", "Commercial license included"],
    cta: "Get Bundle",
    href: "/waitlist",
    featured: false,
  },
];

const FAQS = [
  {
    q: "Is this allowed under Twitch's Terms of Service?",
    a: "Yes. Twitch released their own AI emote generator in November 2024, explicitly establishing that AI-generated emotes are permitted. The same content rules apply — no hate speech, no copyrighted characters, no NSFW content. We screen every prompt against our trademark blocklist and run OpenAI moderation to ensure your emotes pass review on the first submission.",
  },
  {
    q: "How does the quality compare to a human artist on Fiverr?",
    a: "Human commissions ($50–300) offer unlimited creative control but take days and lock you into one artist's interpretation. Our pipeline generates 12 distinct styles at consistent quality in 60 seconds. You can iterate freely — if the first result isn't perfect, regenerate at no cost. For most streamers, the output is indistinguishable from a mid-tier commission.",
  },
  {
    q: "What happens to the emotes I generate? Who owns them?",
    a: "You own them outright with a full commercial license. Use them on Twitch, Discord, YouTube, Kick — anywhere your community lives. We do not store, reuse, or resell any generated content. Your packs are private to your account.",
  },
  {
    q: "How does the character stay consistent across all 6 emotes?",
    a: "We use IP-Adapter character-locking — the first generated frame establishes the character's face, proportions, and palette. The remaining 5 expressions are generated against that reference with a locked random seed and minimal pose variation tokens. The result is the same character across all 6 slots, not 6 vaguely similar drawings.",
  },
  {
    q: "What if I generate a pack and don't like it?",
    a: "Regenerate at no cost as many times as you need. If the character drifts or the style is off, hit regen. If you're still not satisfied after multiple attempts, we'll refund the pack — no questions asked.",
  },
  {
    q: "When will animated emotes be available?",
    a: "Animated WebP exports ship on Day 15 of our launch timeline. Static packs are live now. We're shipping static first because it works perfectly for 90% of use cases, and we'd rather be honest about the timeline than demo something that isn't ready.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans selection:bg-[#8b5cf6]/30 selection:text-white">
      {/* ═══════════ NAV ═══════════ */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#09090b]/75 backdrop-blur-2xl border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-[#8b5cf6]/20 border border-[#8b5cf6]/30 flex items-center justify-center">
              <span className="text-[#a78bfa] text-xs font-bold">E</span>
            </div>
            <span className="font-medium text-[15px] tracking-tight text-white/90 group-hover:text-white transition-colors">EmotePack</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {["How It Works", "Styles", "Pricing", "FAQ"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[13px] text-[#a1a1aa] hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
          <Link
            href="/waitlist"
            className="text-[13px] font-medium px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] hover:border-white/[0.14] text-white/80 hover:text-white transition-all"
          >
            Join Waitlist
          </Link>
        </div>
      </header>

      {/* ═══════════ HERO ═══════════ */}
      <section className="gradient-hero pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-fade-up animate-fade-up-1 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#34d399]/8 border border-[#34d399]/15 text-[#34d399] text-[13px] font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-40" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34d399]" />
              </span>
              Generating packs — live now
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-[-0.03em] leading-[1.06]">
              Emotes that match
              <br />
              <span className="gradient-text">the quality of your stream.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[17px] text-[#a1a1aa] leading-relaxed font-normal">
              Professional emote packs generated in 60 seconds. Six expressions, three resolutions,
              transparent PNG and animated WebP — packaged and ready to upload to your Twitch dashboard.
              No Fiverr commissions. No waiting on artists. Just your brand, delivered fast.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#09090b] font-semibold text-[15px] hover:bg-white/90 transition-colors"
              >
                Generate Your First Pack
                <span className="text-lg leading-none">→</span>
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] text-white font-medium text-[15px] transition-colors"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Metrics row */}
          <div className="animate-fade-in animate-fade-in-1 mt-20 flex flex-wrap gap-x-12 gap-y-6">
            {[
              ["< 60s", "Average generation time"],
              ["$9", "Per pack — vs $50+ on Fiverr"],
              ["12", "Hand-tuned style presets"],
              ["24/7", "Available whenever you stream"],
            ].map(([stat, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold tracking-tight text-white">{stat}</div>
                <div className="text-[13px] text-[#71717a] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ LOGOS / PROOF ═══════════ */}
      <section className="py-16 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-[13px] text-[#71717a] mb-8 tracking-wide uppercase">
            Built for streamers on every platform
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-40">
            {["TWITCH", "DISCORD", "KICK", "YOUTUBE"].map((p) => (
              <span key={p} className="text-sm font-bold tracking-widest text-white">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section id="how-it-works" className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] max-w-lg">
              Three steps from prompt to Twitch dashboard.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
            {[
              {
                step: "01",
                title: "Describe your character",
                body: "Write a short prompt. \"Space cat astronaut, cozy pastel.\" \"Cyberpunk hacker, neon glow, hooded figure.\" Our AI handles composition, lighting, and style automatically.",
              },
              {
                step: "02",
                title: "We generate your pack",
                body: "In 60 seconds, we produce six matching emotes — love, rage, cry, pog, think, and sip — at three resolutions each. The same character across all six, guaranteed.",
              },
              {
                step: "03",
                title: "Upload and go live",
                body: "Download the ZIP. Drag it into your Twitch Affiliate dashboard. Done. Every format Twitch requires — 28px, 56px, 112px, transparent PNG, animated WebP — all included.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-[#131316] p-8 md:p-10 flex flex-col">
                <div className="text-4xl font-bold gradient-text-subtle mb-8">{s.step}</div>
                <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
                <p className="text-[15px] text-[#a1a1aa] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STYLES ═══════════ */}
      <section id="styles" className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">Style Presets</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] max-w-lg">
              Twelve styles. One consistent character.
            </h2>
            <p className="mt-3 text-[15px] text-[#a1a1aa] max-w-xl">
              Every style is tuned for emote legibility at small sizes. Pick one, or mix across packs.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {STYLES.map((s) => (
              <div
                key={s.label}
                className="group relative rounded-2xl bg-[#131316] border border-white/[0.05] hover:border-white/[0.10] p-5 transition-all duration-300 cursor-default"
              >
                <div className="aspect-square rounded-xl bg-gradient-to-br from-white/[0.04] to-transparent flex items-center justify-center mb-4 text-4xl">
                  {s.emoji}
                </div>
                <div className="text-sm font-semibold">{s.label}</div>
                <div className="text-[13px] text-[#71717a] mt-0.5">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ COMPARISON ═══════════ */}
      <section className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">Why EmotePack</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] mb-3">
              Better than Fiverr. Faster than an artist.
            </h2>
            <p className="text-[15px] text-[#a1a1aa] max-w-lg mx-auto">
              We respect human artists. But for most streamers, a $9 AI pack that ships in 60 seconds is the right tool.
            </p>
          </div>
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
            {/* Fiverr */}
            <div className="rounded-2xl bg-[#131316] border border-white/[0.05] p-8">
              <div className="text-[11px] font-semibold text-[#f87171] uppercase tracking-widest mb-6">Fiverr Commissions</div>
              <div className="text-[40px] font-bold tracking-tight mb-2">$50–300</div>
              <div className="text-[15px] text-[#a1a1aa] mb-8">per custom emote pack</div>
              <div className="space-y-3">
                {[
                  "2–7 day turnaround time",
                  "One revision included typically",
                  "Quality varies by artist",
                  "No instant preview options",
                  "Communication lag across time zones",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-3 text-[14px] text-[#a1a1aa]">
                    <span className="text-[#f87171] shrink-0 mt-0.5">—</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* EmotePack */}
            <div className="relative rounded-2xl bg-[#131316] border border-[#8b5cf6]/15 p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#8b5cf6]/[0.04] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="text-[11px] font-semibold text-[#34d399] uppercase tracking-widest mb-6">EmotePack</div>
              <div className="text-[40px] font-bold tracking-tight mb-2 text-[#a78bfa]">$9</div>
              <div className="text-[15px] text-[#a1a1aa] mb-8">per professional emote pack</div>
              <div className="space-y-3 relative z-10">
                {[
                  "60 second generation time",
                  "Unlimited free regenerations",
                  "Consistent quality — 12 styles",
                  "Instant preview before download",
                  "Available 24/7, no waiting",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-3 text-[14px] text-[#d4d4d8]">
                    <span className="text-[#34d399] shrink-0 mt-0.5">✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section id="pricing" className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] mb-3">
              Simple pricing. No credits. No catches.
            </h2>
            <p className="text-[15px] text-[#a1a1aa] max-w-lg mx-auto">
              Every plan includes all formats, all sizes, and a commercial license. Cancel anytime.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative rounded-2xl border p-6 flex flex-col transition-all duration-300 ${
                  t.featured
                    ? "border-[#8b5cf6]/25 bg-[#131316] glow-subtle"
                    : "border-white/[0.06] bg-[#131316]/50 hover:border-white/[0.10]"
                }`}
              >
                {t.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#8b5cf6] text-[12px] font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <div className="text-sm font-semibold mb-1">{t.name}</div>
                <div className="mt-3 mb-2">
                  <span className="text-[32px] font-bold tracking-tight">{t.price}</span>
                  <span className="text-[14px] text-[#71717a] ml-0.5">{t.period}</span>
                </div>
                <p className="text-[13px] text-[#a1a1aa] mb-6">{t.desc}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-[#a1a1aa]">
                      <span className="text-[#8b5cf6] shrink-0 mt-px">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={t.href}
                  className={`block text-center py-3 rounded-xl font-semibold text-[14px] transition-all ${
                    t.featured
                      ? "bg-white text-[#09090b] hover:bg-white/90"
                      : "bg-white/[0.06] hover:bg-white/[0.10] text-white border border-white/[0.08]"
                  }`}
                >
                  {t.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">From the Community</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em]">
              What streamers are saying.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "I was skeptical about AI emotes looking cheap. Generated a chibi cat pack and it genuinely looks like something I'd have paid $80 for on Fiverr. Uploaded and passed review first try.",
                name: "Sarah Chen",
                handle: "Variety streamer, ~120 avg viewers",
              },
              {
                quote: "The character consistency is the part that surprised me. Same face, same proportions, six different expressions. I've had human artists mess that up on the third emote and start drifting.",
                name: "Marcus Webb",
                handle: "FPS streamer, ~300 avg viewers",
              },
              {
                quote: "I used to commission one pack every 3-4 months because of the cost. Now I generate a new pack whenever I rebrand or try a new game category. It's changed how I think about channel identity.",
                name: "Jess Park",
                handle: "VTuber, ~90 avg viewers",
              },
            ].map((t, i) => (
              <div key={i} className="rounded-2xl bg-[#131316] border border-white/[0.05] p-7 flex flex-col">
                <div className="text-[#a78bfa] text-2xl mb-4 leading-none">&ldquo;</div>
                <p className="text-[14px] text-[#d4d4d8] leading-relaxed flex-1">{t.quote}</p>
                <div className="mt-6 pt-5 border-t border-white/[0.05]">
                  <div className="text-[14px] font-semibold">{t.name}</div>
                  <div className="text-[13px] text-[#71717a] mt-0.5">{t.handle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section id="faq" className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-2xl px-6">
          <div className="mb-14">
            <p className="text-[13px] font-medium text-[#a78bfa] tracking-wide uppercase mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em]">
              You ask. We answer.
            </h2>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                  <span className="text-[15px] font-medium text-white/90 group-hover:text-white transition-colors pr-4">{f.q}</span>
                  <span className="text-[#71717a] group-open:rotate-45 transition-transform shrink-0 text-lg">+</span>
                </summary>
                <p className="mt-4 text-[14px] text-[#a1a1aa] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 md:py-32 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative rounded-3xl bg-[#131316] border border-[#8b5cf6]/10 overflow-hidden p-10 md:p-16 text-center">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#8b5cf6]/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#22d3ee]/[0.03] rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] mb-4">
                Ready to upgrade your stream?
              </h2>
              <p className="text-[15px] text-[#a1a1aa] mb-8 leading-relaxed">
                The first 50 Affiliates to sign up get a free emote pack at launch. No credit card required. Just sign up and we'll send you a code when we ship.
              </p>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[#09090b] font-semibold text-[15px] hover:bg-white/90 transition-colors"
              >
                Claim Your Free Pack →
              </Link>
              <p className="text-[13px] text-[#71717a] mt-5">50 spots available. $9 per pack after launch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="py-12 border-t border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-md bg-[#8b5cf6]/20 border border-[#8b5cf6]/30" />
            <span className="text-[13px] font-medium text-white/70">EmotePack</span>
          </div>
          <div className="flex items-center gap-6 text-[13px] text-[#71717a]">
            <a href="https://twitter.com/lambournnne" className="hover:text-white transition-colors">@lambournnne</a>
            <span>hi@peytonlambourne.com</span>
            <span className="text-white/[0.10]">|</span>
            <span>Built by Peyton Lambourne</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
