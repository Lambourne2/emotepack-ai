"use client";
import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const r = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(r.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans flex items-center justify-center px-6 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#8b5cf6]/[0.04] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[#22d3ee]/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        {/* Back */}
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#71717a] hover:text-white transition-colors mb-12"
        >
          <span className="text-lg leading-none">←</span> Back to EmotePack
        </a>

        {/* Status */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#34d399]/8 border border-[#34d399]/15 text-[#34d399] text-[13px] font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34d399]" />
          </span>
          {new Date().toISOString().split("T")[0].replace(/-/g, ".")} — Launching in 14 days
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.1] mb-4">
          Join the waitlist.
          <br />
          <span className="gradient-text">Get early access.</span>
        </h1>
        <p className="text-[15px] text-[#a1a1aa] leading-relaxed mb-8 max-w-md">
          The first 50 streamers get a free emote pack at launch plus lifetime 50% off the Unlimited plan.
          One email when we launch. No spam, ever.
        </p>

        {status !== "done" ? (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 mb-12">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 min-w-0 px-5 py-4 rounded-xl bg-[#131316] border border-white/[0.08] focus:border-[#8b5cf6]/40 focus:outline-none text-white placeholder:text-[#52525b] transition-colors text-[15px]"
            />
            <button
              disabled={status === "loading"}
              className="px-8 py-4 rounded-xl bg-white text-[#09090b] font-semibold text-[15px] hover:bg-white/90 transition-colors disabled:opacity-60 shrink-0"
            >
              {status === "loading" ? "Joining…" : "Count Me In"}
            </button>
          </form>
        ) : (
          <div className="rounded-2xl bg-[#34d399]/[0.06] border border-[#34d399]/15 p-6 mb-12">
            <div className="text-[#34d399] font-semibold text-[15px] mb-1">You&apos;re on the list.</div>
            <p className="text-[14px] text-[#a1a1aa]">We&apos;ll email you once when we launch. That&apos;s it.</p>
          </div>
        )}

        {status === "error" && (
          <p className="mt-2 mb-8 text-[13px] text-[#f87171]">Something went wrong. Try again or reach out on X @lambournnne.</p>
        )}

        {/* Perk grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: "50", label: "Free pack spots" },
            { value: "50%", label: "Lifetime discount" },
            { value: "1", label: "Email at launch" },
            { value: "0", label: "Spam. Ever." },
          ].map((p) => (
            <div
              key={p.label}
              className="rounded-xl bg-[#131316] border border-white/[0.05] p-4 text-center"
            >
              <div className="text-xl font-bold gradient-text-subtle">{p.value}</div>
              <div className="text-[12px] text-[#71717a] mt-1">{p.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-16 text-[12px] text-[#52525b] text-center">
          Built by <a href="https://twitter.com/lambournnne" className="hover:text-white transition-colors">Peyton Lambourne</a>.
          No credit card required to join.
        </p>
      </div>
    </main>
  );
}
