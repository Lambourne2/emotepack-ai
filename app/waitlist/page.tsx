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
    <main className="min-h-screen bg-[#0a0a0b] text-[#fafafa] font-sans flex items-center justify-center px-6">
      {/* Bg glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#9146ff]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Back link */}
        <a href="/" className="inline-flex items-center gap-1 text-sm text-[#a1a1aa] hover:text-white transition-colors mb-10">
          ← Back
        </a>

        {/* Status chip */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#00ff88] text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          {new Date().toISOString().split("T")[0].replace(/-/g, ".")} — launching in 14 days
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-3">
          You&apos;re early.
          <br />
          <span className="gradient-text">That&apos;s a good thing.</span>
        </h1>
        <p className="text-lg text-[#a1a1aa] mb-8 leading-relaxed">
          First 50 signups get a free emote pack at launch + lifetime 50% off the Unlimited plan. One launch email. One &ldquo;we shipped&rdquo; email. That&apos;s it.
        </p>

        {status !== "done" ? (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 min-w-0 px-5 py-4 rounded-2xl bg-[#18181b] border border-white/10 focus:border-[#9146ff]/50 focus:outline-none text-white placeholder:text-[#52525b] transition-colors text-base"
            />
            <button
              disabled={status === "loading"}
              className="px-8 py-4 rounded-2xl gradient-purple text-white font-semibold text-base glow-purple glow-purple-hover transition-all duration-300 disabled:opacity-60 shrink-0"
            >
              {status === "loading" ? "Joining..." : "Count Me In →"}
            </button>
          </form>
        ) : (
          <div className="rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/20 p-6">
            <div className="text-[#00ff88] font-semibold mb-1">You&apos;re on the list. 🎉</div>
            <p className="text-sm text-[#a1a1aa]">One launch email is headed your way. That&apos;s our only promise.</p>
          </div>
        )}

        {status === "error" && (
          <p className="mt-4 text-sm text-[#ff4444]">Something went wrong. Try again or DM @lambournnne.</p>
        )}

        {/* Perks */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          {[
            { stat: "50", label: "Free pack spots" },
            { stat: "50%", label: "Lifetime discount" },
            { stat: "1", label: "Email at launch" },
            { stat: "0", label: "Spam. Ever." },
          ].map((p) => (
            <div key={p.label} className="rounded-xl bg-[#18181b] border border-white/5 p-4 text-center">
              <div className="text-2xl font-bold gradient-text">{p.stat}</div>
              <div className="text-xs text-[#a1a1aa] mt-1">{p.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
