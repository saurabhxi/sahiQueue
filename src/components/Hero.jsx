import React from "react";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function Hero({ onStartDemo, onAutoDemo }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F2744] pt-32 pb-28 text-white sm:pt-36 sm:pb-32"
    >
      <div className="hero-dots pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 10%, rgba(40,91,143,0.9), rgba(15,39,68,0) 65%)",
        }}
      />
      <div className="hero-mist pointer-events-none absolute inset-x-0 bottom-0 h-44" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A9DECB]/30 bg-[#0E9367]/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#6EE7B7]">
          <Sparkles className="h-3.5 w-3.5" />
          BUILD FOR UP | UP RISE 2026
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
          <span>→ On-device blur check</span>
          <span>→ Cross-doc mismatch catch</span>
          <span>→ Instant QR slot token</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-6xl">
          Pehle Kagaz Check, Phir Token —{" "}
          <span className="text-[#6EE7B7]">Bina Line, Bina Rejection.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
          UP ke cyber cafes, Jan Seva Kendras (CSCs) aur exam/form counters ke
          liye AI document pre-verification aur smart slot layer — offline-ready
          live stage demo ke saath.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onStartDemo}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F2744] shadow-lg transition hover:bg-[#E8F6F0]"
          >
            Open Live Stage Demo
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onAutoDemo}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <Play className="h-4 w-4" />
            Run 45s Auto-Demo
          </button>
        </div>
      </div>
    </section>
  );
}
