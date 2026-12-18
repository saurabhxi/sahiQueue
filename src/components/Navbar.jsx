import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Problem", href: "#problem" },
  { label: "Algorithm", href: "#algorithm" },
  { label: "Compare", href: "#compare" },
  { label: "Pricing", href: "#pricing" },
  { label: "Privacy", href: "#privacy" },
];

export default function Navbar({ onJumpDemo }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-5 sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md">
            <svg viewBox="0 0 28 28" className="h-5 w-5" aria-hidden="true">
              <rect
                x="4"
                y="6"
                width="12"
                height="2.8"
                rx="1.4"
                fill="#E2E8F0"
              />
              <rect
                x="4"
                y="12.5"
                width="9"
                height="2.8"
                rx="1.4"
                fill="#94A3B8"
              />
              <path
                d="M11 20.5l4 3.5 9-9.5"
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight">SahiQueue</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1.5 backdrop-blur-md md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-200 transition hover:bg-white/15 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={onJumpDemo}
            className="cursor-pointer rounded-full border border-white/20 bg-white px-4 py-2 text-sm font-semibold text-[#0F2744] shadow-sm transition hover:bg-[#E8F6F0]"
          >
            Live Demo
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer rounded-xl border border-white/15 bg-white/10 p-2 text-white backdrop-blur-md md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-6xl rounded-2xl border border-white/15 bg-[#0F2744]/95 p-4 text-white shadow-xl backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onJumpDemo();
              }}
              className="mt-2 cursor-pointer rounded-xl bg-[#0E9367] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Try 45s Live Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
