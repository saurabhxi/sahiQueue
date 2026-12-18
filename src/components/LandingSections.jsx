import React from "react";
import {
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Cpu,
  EyeOff,
  Lock,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import {
  ALGORITHM_SNIPPET,
  COMPARISON_ROWS,
  PRICING_PLANS,
  PRIVACY_PILLARS,
} from "../data/mockData";

export default function LandingSections({ onJumpDemo }) {
  return (
    <div className="space-y-24 px-4 pb-20 sm:px-6">
      {/* Problem & Solution */}
      <section id="problem" className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
            Problem → Solution
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2744]">
            Line lagne ke baad pata chalta hai ki kagaz adhoora hai.
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            UP ke CSCs aur college exam counters par badi bheed ki asli wajah
            slow typing nahi, balki blurry scans aur Aadhaar/marksheet mismatch
            hain.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#EEB8B8] bg-[#FDEEEE]/70 p-6">
            <div className="text-xs font-semibold tracking-wider text-[#C93B3B] uppercase">
              Aaj ka workflow
            </div>
            <h3 className="mt-1.5 text-xl font-bold text-[#0F2744]">
              Counter Par Rejection
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1E293B]">
              <li>• Citizen ~1–2 ghante line mein wait karta hai</li>
              <li>• Counter par blurry photo ya DOB mismatch nikalta hai</li>
              <li>
                • Operator ko samjhane aur dubara scan karne mein samay jaata
                hai
              </li>
              <li>• Wahi citizen agle din phir queue mein lagta hai</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#A9DECB] bg-[#E8F6F0]/70 p-6">
            <div className="text-xs font-semibold tracking-wider text-[#0A6E4D] uppercase">
              SahiQueue layer
            </div>
            <h3 className="mt-1.5 text-xl font-bold text-[#0F2744]">
              Pehle Check, Phir Token
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1E293B]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9367]" />
                Ghar ya gate par hi blur & glare score check ho jaata hai
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9367]" />
                Mismatch milte hi clear Hindi/English checklist alert dikhta hai
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9367]" />
                Sirf verified cases ko smart ETA wala QR token milta hai
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9367]" />
                Operator counter fast aur predictable pace par chalta hai
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Algorithm */}
      <section id="algorithm" className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              Verification Pipeline
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2744]">
              3-Gate Deterministic Pre-Check Engine
            </h2>
            <div className="mt-6 space-y-3.5">
              {[
                {
                  step: "01",
                  title: "Edge Sharpness Gate",
                  desc: "Client-side canvas gradient score blurry ya over-exposed scan ko queue se pehle hi rok deta hai.",
                },
                {
                  step: "02",
                  title: "Cross-Document Rule Check",
                  desc: "Name, DOB, father name aur certificate validity ko form schema ke against compare karta hai.",
                },
                {
                  step: "03",
                  title: "Smart Slot Token Layer",
                  desc: "Pass hone par unique QR token ID aur counter ETA slot issue karke queue mein add karta hai.",
                },
              ].map((row) => (
                <div
                  key={row.step}
                  className="flex gap-3.5 rounded-xl border border-[#DCE3EC] bg-white p-4"
                >
                  <span className="font-mono text-sm font-bold text-[#0E9367]">
                    {row.step}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F2744]">
                      {row.title}
                    </div>
                    <p className="mt-0.5 text-sm text-[#64748B]">{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#1B3B61] bg-[#142336] shadow-lg">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C93B3B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C4771A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0E9367]" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                precheck-pipeline.js
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-[#6EE7B7] sm:text-[13px]">
              <code>{ALGORITHM_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="mx-auto max-w-6xl">
        <div className="mb-6 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
            <Sliders className="h-3.5 w-3.5" />
            Comparison
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2744]">
            Existing workflows vs SahiQueue
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#DCE3EC] bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE3EC] bg-[#F7F9FC] text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                <th className="px-4 py-3.5">Capability</th>
                <th className="bg-[#E8F6F0] px-4 py-3.5 text-[#0A6E4D]">
                  SahiQueue
                </th>
                <th className="px-4 py-3.5">Normal Token</th>
                <th className="px-4 py-3.5">WhatsApp Cafe</th>
                <th className="px-4 py-3.5">DigiLocker Alone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-4 py-3.5 font-semibold text-[#0F2744]">
                    {row.feature}
                  </td>
                  <td className="bg-[#E8F6F0]/45 px-4 py-3.5 font-semibold text-[#0A6E4D]">
                    {row.sahiqueue}
                  </td>
                  <td className="px-4 py-3.5 text-[#64748B]">
                    {row.normalToken}
                  </td>
                  <td className="px-4 py-3.5 text-[#64748B]">
                    {row.whatsappCafe}
                  </td>
                  <td className="px-4 py-3.5 text-[#64748B]">
                    {row.digilockerOnly}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
            <Building2 className="h-3.5 w-3.5" />
            B2B Pilot Pricing
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2744]">
            Simple monthly SaaS for cafes & CSCs
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Indicative pilot tiers pitched for UP cyber cafes, Jan Seva Kendras,
            and exam desks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                plan.highlight
                  ? "border-[#0F2744] bg-[#0F2744] text-white shadow-lg"
                  : "border-[#DCE3EC] bg-white text-[#1E293B]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{plan.name}</h3>
                {plan.highlight && (
                  <span className="rounded-full bg-[#0E9367] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Recommended
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-mono text-3xl font-extrabold">
                  {plan.price}
                </span>
                <span
                  className={`text-xs ${plan.highlight ? "text-slate-300" : "text-[#64748B]"}`}
                >
                  {plan.unit}
                </span>
              </div>
              <p
                className={`mt-2 text-sm ${plan.highlight ? "text-slate-300" : "text-[#64748B]"}`}
              >
                {plan.desc}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.highlight ? "text-[#6EE7B7]" : "text-[#0E9367]"
                      }`}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onJumpDemo}
                className={`mt-6 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-white text-[#0F2744] hover:bg-[#E8F6F0]"
                    : "border border-[#DCE3EC] bg-[#F7F9FC] text-[#0F2744] hover:border-[#285B8F]"
                }`}
              >
                Test in Live Demo
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#0A6E4D] uppercase">
              <Lock className="h-3.5 w-3.5" />
              Privacy & Trust Model
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F2744] sm:text-3xl">
              Data kam, bharosa zyada.
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRIVACY_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] p-4"
              >
                {idx === 0 ? (
                  <EyeOff className="h-5 w-5 text-[#0E9367]" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-[#0E9367]" />
                )}
                <h3 className="mt-3 text-sm font-bold text-[#0F2744]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl border-t border-[#DCE3EC] pt-8 text-center text-xs text-[#64748B] sm:flex sm:items-center sm:justify-between sm:text-left">
        <div className="font-semibold text-[#0F2744]">
          SahiQueue • BUILD FOR UP | UP RISE 2026
        </div>
        <div className="mt-2 sm:mt-0">
          Client-side deterministic stage demo — no external APIs required.
        </div>
      </footer>
    </div>
  );
}
