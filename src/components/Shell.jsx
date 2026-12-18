import React from "react";
import {
  Sun,
  Moon,
  Home,
  ScanLine,
  LayoutGrid,
  Clock,
  Monitor,
  Languages,
} from "lucide-react";

export const tx = (lang, en, hi) => (lang === "hi" ? hi : en);

export function BrandMark({ className = "w-7 h-7" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="8"
        className="fill-emerald-600 dark:fill-emerald-500"
      />
      <path
        d="M9 11.5L16 7.5L23 11.5V20.5L16 24.5L9 20.5V11.5Z"
        className="fill-white/15"
      />
      <path
        d="M11.5 16.5L14.7 19.5L20.8 13"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceGlyph({ category, className = "w-9 h-9" }) {
  const palette = {
    Exams:
      "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    Certificates:
      "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60",
    "ID & Tax":
      "bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    Schemes:
      "bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60",
  };
  const cls = palette[category] || palette.Exams;

  return (
    <div
      className={`${className} rounded-xl border flex items-center justify-center shrink-0 ${cls}`}
    >
      {category === "Exams" && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="4" y="3" width="16" height="18" rx="3" />
          <circle cx="12" cy="9.5" r="2.3" />
          <path
            d="M8.5 16.5c.8-1.8 2.1-2.5 3.5-2.5s2.7.7 3.5 2.5"
            strokeLinecap="round"
          />
        </svg>
      )}
      {category === "Certificates" && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M6 4h9l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
          <path d="M15 4v4h4M8.5 13h7M8.5 16.5h4.5" strokeLinecap="round" />
        </svg>
      )}
      {category === "ID & Tax" && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <circle cx="8.5" cy="11.5" r="1.8" />
          <path d="M13 10h5M13 13.5h4" strokeLinecap="round" />
        </svg>
      )}
      {category === "Schemes" && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 3l8 4-8 4-8-4 8-4z" />
          <path
            d="M6 10.5v5c0 1.4 2.7 3 6 3s6-1.6 6-3v-5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

export function HeroIllustration({ lang }) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-6 sm:p-8 preview-grid">
        <svg
          viewBox="0 0 360 270"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="SahiQueue workflow illustration"
        >
          {/* Document Frame */}
          <rect
            x="20"
            y="26"
            width="164"
            height="214"
            rx="18"
            className="fill-white dark:fill-zinc-950 stroke-zinc-200 dark:stroke-zinc-800"
            strokeWidth="1.5"
          />
          {/* Crop corner marks */}
          <path
            d="M40 58V48H50M164 58V48H154M40 156V166H50M164 156V166H154"
            className="stroke-emerald-500"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Portrait frame */}
          <rect
            x="52"
            y="56"
            width="100"
            height="102"
            rx="12"
            className="fill-zinc-100 dark:fill-zinc-900"
          />
          <circle
            cx="102"
            cy="92"
            r="18"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
          <path
            d="M72 146C76 126 88 118 102 118C116 118 128 126 132 146"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
          {/* Signature line */}
          <rect
            x="44"
            y="176"
            width="116"
            height="24"
            rx="7"
            className="fill-zinc-50 dark:fill-zinc-900 stroke-zinc-200 dark:stroke-zinc-800"
          />
          <path
            d="M62 191C72 182 82 194 94 186C106 179 114 193 136 186"
            className="stroke-zinc-600 dark:stroke-zinc-300"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Size bar */}
          <rect
            x="44"
            y="212"
            width="76"
            height="8"
            rx="4"
            className="fill-emerald-500/80"
          />
          <rect
            x="126"
            y="212"
            width="34"
            height="8"
            rx="4"
            className="fill-zinc-200 dark:fill-zinc-800"
          />

          {/* Connecting line */}
          <path
            d="M184 128H216"
            className="stroke-emerald-500"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle cx="200" cy="128" r="4" className="fill-emerald-500" />

          {/* Token Card */}
          <rect
            x="216"
            y="48"
            width="124"
            height="172"
            rx="18"
            className="fill-white dark:fill-zinc-950 stroke-zinc-200 dark:stroke-zinc-800"
            strokeWidth="1.5"
          />
          <rect
            x="232"
            y="64"
            width="62"
            height="18"
            rx="9"
            className="fill-emerald-50 dark:fill-emerald-950/70"
          />
          <circle cx="242" cy="73" r="3.5" className="fill-emerald-500" />
          <rect
            x="250"
            y="70.5"
            width="34"
            height="5"
            rx="2.5"
            className="fill-emerald-700/70 dark:fill-emerald-300/80"
          />

          {/* Minimal QR block */}
          <rect
            x="242"
            y="96"
            width="72"
            height="72"
            rx="10"
            className="fill-zinc-50 dark:fill-zinc-900 stroke-zinc-200 dark:stroke-zinc-800"
          />
          <rect
            x="252"
            y="106"
            width="16"
            height="16"
            rx="3"
            className="fill-zinc-900 dark:fill-zinc-100"
          />
          <rect
            x="288"
            y="106"
            width="16"
            height="16"
            rx="3"
            className="fill-zinc-900 dark:fill-zinc-100"
          />
          <rect
            x="252"
            y="142"
            width="16"
            height="16"
            rx="3"
            className="fill-zinc-900 dark:fill-zinc-100"
          />
          <rect
            x="274"
            y="126"
            width="10"
            height="10"
            rx="2"
            className="fill-emerald-500"
          />
          <rect
            x="290"
            y="144"
            width="14"
            height="6"
            rx="2"
            className="fill-zinc-500 dark:fill-zinc-400"
          />
          <rect
            x="274"
            y="108"
            width="8"
            height="8"
            rx="2"
            className="fill-zinc-400 dark:fill-zinc-500"
          />

          <rect
            x="244"
            y="182"
            width="68"
            height="8"
            rx="4"
            className="fill-zinc-900 dark:fill-zinc-200"
          />
          <rect
            x="254"
            y="196"
            width="48"
            height="6"
            rx="3"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
        </svg>

        <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 border-t border-zinc-200/80 dark:border-zinc-800 pt-3">
          <span>
            {tx(lang, "38 KB · Sharp · Centered", "38 KB · स्पष्ट · सही आकार")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {tx(lang, "Token Ready", "टोकन तैयार")}
          </span>
        </div>
      </div>
    </div>
  );
}

export function TokenQrSvg({ value = "SQ-101", size = 128 }) {
  const grid = 11;
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) % 1000003;
  }

  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= grid - 3) || (r >= grid - 3 && c < 3);

  const cells = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (isFinder(r, c)) continue;
      const bit = ((hash >> ((r * grid + c) % 19)) ^ (r * 7 + c * 13)) & 1;
      if (bit) cells.push({ r, c });
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid * 10} ${grid * 10}`}
      className="rounded-xl bg-white p-2 border border-zinc-200"
      role="img"
      aria-label={`Token QR ${value}`}
    >
      {/* 3 finder squares */}
      {[
        [0, 0],
        [(grid - 3) * 10, 0],
        [0, (grid - 3) * 10],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <rect x="1" y="1" width="28" height="28" rx="5" fill="#18181b" />
          <rect x="6" y="6" width="18" height="18" rx="3" fill="#ffffff" />
          <rect x="10" y="10" width="10" height="10" rx="2" fill="#059669" />
        </g>
      ))}
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c * 10 + 1.5}
          y={r * 10 + 1.5}
          width="7"
          height="7"
          rx="1.8"
          fill="#18181b"
        />
      ))}
    </svg>
  );
}

export default function Shell({
  route,
  navigate,
  dark,
  onToggleTheme,
  lang,
  onToggleLang,
  children,
}) {
  const navItems = [
    { path: "/", label: tx(lang, "Services", "सेवाएं"), icon: Home },
    {
      path: "/check",
      label: tx(lang, "Pre-Check", "प्री-चेक"),
      icon: ScanLine,
    },
    {
      path: "/previews",
      label: tx(lang, "Previews", "सैंपल"),
      icon: LayoutGrid,
    },
    { path: "/status", label: tx(lang, "Status", "स्टेटस"), icon: Clock },
    { path: "/operator", label: tx(lang, "Counter", "काउंटर"), icon: Monitor },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <BrandMark className="w-7 h-7 transition-transform group-hover:scale-105" />
            <span className="font-semibold tracking-tight text-base">
              SahiQueue
            </span>
          </button>

          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const active = route === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`px-3.5 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                    active
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleLang}
              className="h-9 px-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Switch Language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "हिं" : "EN"}</span>
            </button>

            <button
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 inline-flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {dark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 pb-28 md:pb-16">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-zinc-200/80 dark:border-zinc-800/80 py-8">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            SahiQueue ·{" "}
            {tx(
              lang,
              "On-device document pre-check & queue demo",
              "ऑन-डिवाइस डॉक्यूमेंट प्री-चेक और कतार डेमो",
            )}
          </span>
          <span>
            {tx(
              lang,
              "No account required · Files stay in your browser",
              "लॉगिन नहीं चाहिए · फ़ाइलें आपके ब्राउज़र में ही रहती हैं",
            )}
          </span>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] transition-colors cursor-pointer ${
                  active
                    ? "text-emerald-600 dark:text-emerald-400 font-medium"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
