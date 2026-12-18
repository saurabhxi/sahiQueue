import React, { useState } from "react";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import { SAMPLE_PREVIEWS } from "../data/services";
import { tx } from "../components/Shell";

function PreviewArt({ kind, good }) {
  if (kind === "photo") {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="w-full h-28"
        aria-hidden="true"
      >
        <rect
          x="52"
          y="10"
          width="76"
          height="100"
          rx="10"
          className={
            good
              ? "fill-zinc-50 dark:fill-zinc-900 stroke-emerald-500/70"
              : "fill-zinc-200 dark:fill-zinc-800 stroke-amber-500/70"
          }
          strokeWidth="1.5"
        />
        {!good && (
          <ellipse
            cx="105"
            cy="54"
            rx="22"
            ry="30"
            className="fill-zinc-400/50 dark:fill-zinc-950/60"
          />
        )}
        <circle
          cx={good ? 90 : 81}
          cy={good ? 46 : 42}
          r="15"
          className={
            good
              ? "fill-zinc-400 dark:fill-zinc-600"
              : "fill-zinc-500/70 dark:fill-zinc-600/60"
          }
        />
        <path
          d={
            good
              ? "M64 96C68 78 78 70 90 70C102 70 112 78 116 96"
              : "M56 102C60 80 72 72 82 72C94 72 104 82 108 102"
          }
          className={
            good
              ? "fill-zinc-400 dark:fill-zinc-600"
              : "fill-zinc-500/70 dark:fill-zinc-600/60"
          }
        />
        {good && (
          <path
            d="M60 22V17H65M120 22V17H115M60 98V103H65M120 98V103H115"
            className="stroke-emerald-500"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    );
  }

  if (kind === "signature") {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="w-full h-28"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="30"
          width="136"
          height="60"
          rx="10"
          className={
            good
              ? "fill-white dark:fill-zinc-950 stroke-emerald-500/70"
              : "fill-zinc-200 dark:fill-zinc-800 stroke-amber-500/70"
          }
          strokeWidth="1.5"
        />
        {!good && (
          <rect
            x="92"
            y="30"
            width="66"
            height="60"
            rx="8"
            className="fill-zinc-400/40 dark:fill-zinc-950/50"
          />
        )}
        <path
          d={
            good
              ? "M42 66C55 46 66 76 82 56C95 42 108 74 136 58"
              : "M58 68C64 62 72 70 80 65C86 61 92 67 98 64"
          }
          className={
            good
              ? "stroke-zinc-900 dark:stroke-zinc-100"
              : "stroke-zinc-500/60 dark:stroke-zinc-500"
          }
          strokeWidth={good ? "2.4" : "1.2"}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "document") {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="w-full h-28"
        aria-hidden="true"
      >
        <g transform={good ? "" : "rotate(-6 90 60) translate(6 4)"}>
          <rect
            x="44"
            y="12"
            width="92"
            height="96"
            rx="8"
            className={
              good
                ? "fill-white dark:fill-zinc-950 stroke-emerald-500/70"
                : "fill-zinc-100 dark:fill-zinc-900 stroke-amber-500/70"
            }
            strokeWidth="1.5"
          />
          <rect
            x="58"
            y="26"
            width="44"
            height="6"
            rx="3"
            className="fill-zinc-700 dark:fill-zinc-300"
          />
          <rect
            x="58"
            y="42"
            width="64"
            height="5"
            rx="2.5"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
          <rect
            x="58"
            y="54"
            width="56"
            height="5"
            rx="2.5"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
          <rect
            x="58"
            y="66"
            width="60"
            height="5"
            rx="2.5"
            className="fill-zinc-300 dark:fill-zinc-700"
          />
          <circle
            cx="116"
            cy="88"
            r="9"
            className={
              good
                ? "fill-emerald-500/25 stroke-emerald-500"
                : "fill-amber-500/20 stroke-amber-500"
            }
          />
          {!good && (
            <circle
              cx="96"
              cy="54"
              r="20"
              className="fill-white/75 dark:fill-zinc-200/30"
            />
          )}
        </g>
      </svg>
    );
  }

  // square ID crop
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      className="w-full h-28"
      aria-hidden="true"
    >
      <rect
        x="45"
        y="15"
        width="90"
        height="90"
        rx="10"
        className={
          good
            ? "fill-zinc-50 dark:fill-zinc-900 stroke-emerald-500/70"
            : "fill-zinc-200 dark:fill-zinc-800 stroke-amber-500/70"
        }
        strokeWidth="1.5"
      />
      <circle
        cx="90"
        cy={good ? 48 : 30}
        r={good ? 15 : 22}
        className="fill-zinc-400 dark:fill-zinc-600"
      />
      <path
        d={
          good
            ? "M64 94C68 76 78 70 90 70C102 70 112 76 116 94"
            : "M56 100C62 72 74 62 90 62C106 62 118 72 124 100"
        }
        className="fill-zinc-400 dark:fill-zinc-600"
      />
    </svg>
  );
}

export default function PreviewsPage({ navigate, lang }) {
  const [filter, setFilter] = useState("All");
  const tabs = ["All", "Exams", "Certificates", "ID & Tax"];

  const items = SAMPLE_PREVIEWS.filter(
    (p) => filter === "All" || p.category === filter,
  );

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {tx(lang, "Visual File Guide", "विजुअल फाइल गाइड")}
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {tx(
              lang,
              "Acceptable vs rejected samples",
              "सही बनाम रिजेक्ट फाइल उदाहरण",
            )}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {tx(
              lang,
              "Compare clean framing against common rejection mistakes before uploading your documents.",
              "अपलोड करने से पहले सही फ्रेमिंग और आम गलतियों की तुलना देखें।",
            )}
          </p>
        </div>

        <button
          onClick={() => navigate("/check")}
          className="h-10 px-5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-medium inline-flex items-center gap-2 self-start sm:self-auto hover:opacity-90 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {tx(lang, "Check My File", "अपनी फाइल जांचें")}
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              filter === tab
                ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Side-by-side Cards */}
      <div className="space-y-8">
        {items.map((item) => (
          <section
            key={item.id}
            className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h2>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {item.spec}
                </p>
              </div>
              <button
                onClick={() => navigate("/check")}
                className="text-xs font-medium text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                {tx(lang, "Test this format", "यह फॉर्मेट टेस्ट करें")}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Acceptable Frame */}
              <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <Check className="w-3.5 h-3.5" />
                    {tx(lang, "Accepted", "स्वीकार्य")}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.goodTitle}
                  </span>
                </div>

                <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 preview-grid p-3">
                  <PreviewArt kind={item.kind} good={true} />
                </div>

                <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  {item.goodPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rejected Frame */}
              <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                    <X className="w-3.5 h-3.5" />
                    {tx(lang, "Often Rejected", "अक्सर रिजेक्ट")}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.badTitle}
                  </span>
                </div>

                <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 preview-grid p-3">
                  <PreviewArt kind={item.kind} good={false} />
                </div>

                <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  {item.badPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <X className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
