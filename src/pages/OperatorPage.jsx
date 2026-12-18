import React, { useState, useEffect, useMemo } from "react";
import {
  Play,
  Check,
  Pause,
  AlertCircle,
  RotateCcw,
  Search,
  Clock,
  ShieldCheck,
  X,
} from "lucide-react";
import { loadQueue, updateQueueToken, resetDemoQueue } from "../data/services";
import { tx } from "../components/Shell";

const QUICK_REASONS = [
  "Blurry face — retake in good daylight",
  "File size exceeds counter portal limit",
  "Signature missing or faint on white paper",
  "Document corners cropped off",
];

export default function OperatorPage({ lang }) {
  const [queue, setQueue] = useState(() => loadQueue());
  const [tab, setTab] = useState("active");
  const [search, setSearch] = useState("");
  const [selectedCode, setSelectedCode] = useState(
    () => loadQueue()[0]?.code || "",
  );
  const [flagMode, setFlagMode] = useState(false);
  const [reasonInput, setReasonInput] = useState(QUICK_REASONS[0]);

  useEffect(() => {
    const onStorage = () => setQueue(loadQueue());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const counts = useMemo(
    () => ({
      serving: queue.filter((t) => t.status === "serving").length,
      waiting: queue.filter((t) => t.status === "waiting").length,
      flagged: queue.filter((t) => t.status === "flagged").length,
      done: queue.filter((t) => t.status === "done").length,
    }),
    [queue],
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return queue.filter((t) => {
      const tabOk =
        tab === "active"
          ? t.status === "serving" || t.status === "waiting"
          : tab === "flagged"
            ? t.status === "flagged"
            : t.status === "done";
      const qOk =
        !q ||
        t.code.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.serviceTitle.toLowerCase().includes(q);
      return tabOk && qOk;
    });
  }, [queue, tab, search]);

  const selected =
    queue.find((t) => t.code === selectedCode) || visible[0] || null;

  const setStatus = (code, status, rejectReason = "") => {
    const updated = updateQueueToken(code, { status, rejectReason });
    setQueue(updated);
    setFlagMode(false);
  };

  const handleCallNext = () => {
    const nextWaiting = queue.find((t) => t.status === "waiting");
    if (!nextWaiting) return;
    const updated = updateQueueToken(nextWaiting.code, {
      status: "serving",
      rejectReason: "",
    });
    setQueue(updated);
    setSelectedCode(nextWaiting.code);
    setTab("active");
  };

  const handleReset = () => {
    const fresh = resetDemoQueue();
    setQueue(fresh);
    setSelectedCode(fresh[0]?.code || "");
    setTab("active");
    setFlagMode(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {tx(lang, "Counter Workspace", "ऑपरेटर डेस्क")}
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {tx(lang, "Live queue desk", "लाइव कतार प्रबंधन")}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCallNext}
            disabled={counts.waiting === 0}
            className="h-10 px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            {tx(lang, "Call Next Waiting", "अगला टोकन बुलाएं")}
          </button>
          <button
            onClick={handleReset}
            className="h-10 px-4 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-600 dark:text-zinc-300 inline-flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {tx(lang, "Reset Demo", "डेमो रीसेट")}
          </button>
        </div>
      </div>

      {/* Minimal Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: tx(lang, "Serving", "काउंटर पर"),
            val: counts.serving,
            cls: "text-emerald-600 dark:text-emerald-400",
          },
          {
            label: tx(lang, "Waiting", "प्रतीक्षा में"),
            val: counts.waiting,
            cls: "text-zinc-900 dark:text-zinc-100",
          },
          {
            label: tx(lang, "Flagged", "सुधार बाकी"),
            val: counts.flagged,
            cls: "text-amber-600 dark:text-amber-400",
          },
          {
            label: tx(lang, "Completed", "पूर्ण"),
            val: counts.done,
            cls: "text-zinc-500 dark:text-zinc-400",
          },
        ].map((m) => (
          <div
            key={m.label}
            className="p-4 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
          >
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              {m.label}
            </div>
            <div className={`text-2xl font-semibold mt-1 ${m.cls}`}>
              {m.val}
            </div>
          </div>
        ))}
      </div>

      {/* Two-Column Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
              {[
                {
                  id: "active",
                  label: tx(
                    lang,
                    `Active (${counts.serving + counts.waiting})`,
                    `सक्रिय (${counts.serving + counts.waiting})`,
                  ),
                },
                {
                  id: "flagged",
                  label: tx(
                    lang,
                    `Flagged (${counts.flagged})`,
                    `फ्लैग्ड (${counts.flagged})`,
                  ),
                },
                {
                  id: "done",
                  label: tx(
                    lang,
                    `Done (${counts.done})`,
                    `पूर्ण (${counts.done})`,
                  ),
                },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    tab === t.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-52">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tx(lang, "Search token...", "टोकन खोजें...")}
                className="w-full h-9 pl-8 pr-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {visible.map((item) => {
              const isSelected = selected?.code === item.code;
              return (
                <button
                  key={item.code}
                  onClick={() => {
                    setSelectedCode(item.code);
                    setFlagMode(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "border-emerald-600 dark:border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20"
                      : "border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-sm">
                        {item.code}
                      </span>
                      <span className="text-sm font-medium truncate">
                        {item.name}
                      </span>
                      {item.status === "serving" && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          {tx(lang, "Serving", "चालू")}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {item.serviceTitle} · {item.desk} · {item.slot}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-medium">
                      {item.fileCheck?.score ?? 0}%
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.fileCheck?.sizeKb || "—"} KB
                    </div>
                  </div>
                </button>
              );
            })}

            {visible.length === 0 && (
              <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-10 text-center text-xs text-zinc-500">
                {tx(
                  lang,
                  "No tokens in this view.",
                  "इस सेक्शन में अभी कोई टोकन नहीं है।",
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Inspection Panel */}
        <div className="lg:col-span-5">
          {selected ? (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 space-y-6 sticky top-24">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    {selected.desk}
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight mt-0.5">
                    {selected.code} · {selected.name}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {selected.serviceTitle} · {selected.slot}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <Clock className="w-3.5 h-3.5" />
                  {selected.status}
                </span>
              </div>

              {/* Pre-check Audit */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 space-y-2.5 text-xs">
                <div className="flex items-center justify-between font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    {tx(lang, "On-Device Pre-Check", "ऑन-डिवाइस प्री-चेक")}
                  </span>
                  <span>{selected.fileCheck?.score ?? 0}%</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { k: "Focus", ok: selected.fileCheck?.blurOk },
                    { k: "Light", ok: selected.fileCheck?.lightOk },
                    {
                      k: `${selected.fileCheck?.sizeKb || 0} KB`,
                      ok: selected.fileCheck?.sizeOk,
                    },
                  ].map((c) => (
                    <div
                      key={c.k}
                      className={`px-2.5 py-1.5 rounded-lg text-center font-medium ${
                        c.ok
                          ? "bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-100/70 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {c.k}
                    </div>
                  ))}
                </div>
                {selected.rejectReason && (
                  <p className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-amber-700 dark:text-amber-300">
                    {selected.rejectReason}
                  </p>
                )}
              </div>

              {/* Action Controls */}
              {!flagMode ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setStatus(selected.code, "serving")}
                    className="h-10 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {tx(lang, "Call Now", "अभी बुलाएं")}
                  </button>
                  <button
                    onClick={() => setStatus(selected.code, "done")}
                    className="h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    {tx(lang, "Mark Done", "पूर्ण करें")}
                  </button>
                  <button
                    onClick={() => setStatus(selected.code, "waiting")}
                    className="h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    {tx(lang, "Move to Hold", "होल्ड पर रखें")}
                  </button>
                  <button
                    onClick={() => setFlagMode(true)}
                    className="h-10 rounded-xl border border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-amber-50 dark:hover:bg-amber-950/40 cursor-pointer"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {tx(lang, "Flag / Reject", "फ्लैग / रिजेक्ट")}
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>
                      {tx(
                        lang,
                        "Select or type reason:",
                        "कारण चुनें या लिखें:",
                      )}
                    </span>
                    <button
                      onClick={() => setFlagMode(false)}
                      className="text-zinc-400 hover:text-zinc-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REASONS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setReasonInput(r)}
                        className={`px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${
                          reasonInput === r
                            ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                            : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={reasonInput}
                    onChange={(e) => setReasonInput(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={() =>
                      setStatus(selected.code, "flagged", reasonInput.trim())
                    }
                    className="w-full h-10 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium cursor-pointer"
                  >
                    {tx(
                      lang,
                      "Confirm Flag & Notify Status Page",
                      "फ्लैग सेव करें",
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 p-10 text-center text-xs text-zinc-500">
              {tx(
                lang,
                "Select any token on the left to inspect.",
                "जांचने के लिए बाईं ओर से कोई टोकन चुनें।",
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
