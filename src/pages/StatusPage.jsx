import React, { useState, useEffect } from "react";
import {
  Search,
  Clock,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  Check,
} from "lucide-react";
import { loadQueue, loadMyCodes } from "../data/services";
import { TokenQrSvg, tx } from "../components/Shell";

const STATUS_META = {
  serving: {
    en: "Serving Now — Go to Counter",
    hi: "आपकी बारी है — काउंटर पर जाएं",
    cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  waiting: {
    en: "In Queue — Pre-Checked",
    hi: "कतार में — प्री-चेक पूरा",
    cls: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
  flagged: {
    en: "Action Needed Before Counter",
    hi: "काउंटर से पहले सुधार जरूरी",
    cls: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  done: {
    en: "Completed",
    hi: "पूरा हो गया",
    cls: "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
  },
};

export default function StatusPage({ navigate, queryParams, lang }) {
  const [queue, setQueue] = useState(() => loadQueue());
  const [myCodes, setMyCodes] = useState(() => loadMyCodes());
  const [inputCode, setInputCode] = useState(
    () => queryParams.get("code") || loadMyCodes()[0] || "SQ-102",
  );
  const [activeCode, setActiveCode] = useState(
    () => queryParams.get("code") || loadMyCodes()[0] || "SQ-102",
  );

  const syncData = () => {
    setQueue(loadQueue());
    setMyCodes(loadMyCodes());
  };

  useEffect(() => {
    const paramCode = queryParams.get("code");
    if (paramCode) {
      setInputCode(paramCode);
      setActiveCode(paramCode);
    }
  }, [queryParams]);

  useEffect(() => {
    const onStorage = () => syncData();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLookup = (e) => {
    e.preventDefault();
    syncData();
    setActiveCode(inputCode.trim().toUpperCase());
  };

  const token = queue.find(
    (t) => t.code.toUpperCase() === activeCode.toUpperCase(),
  );
  const aheadCount = token
    ? queue.filter(
        (t) =>
          (t.status === "waiting" || t.status === "serving") &&
          t.createdAt < token.createdAt &&
          t.code !== token.code,
      ).length
    : 0;

  const quickCodes = Array.from(
    new Set([...myCodes, "SQ-101", "SQ-102", "SQ-103"]),
  ).slice(0, 5);
  const meta = token ? STATUS_META[token.status] || STATUS_META.waiting : null;

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
          {tx(lang, "Live Queue Tracker", "लाइव कतार ट्रैकर")}
        </span>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {tx(lang, "Track your token status", "अपने टोकन का स्टेटस जानें")}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {tx(
            lang,
            "Enter your SQ token code. Updates made on the Operator page sync automatically across browser tabs.",
            "अपना SQ टोकन कोड डालें। ऑपरेटर पेज पर होने वाले बदलाव अपने-आप सिंक होते हैं।",
          )}
        </p>
      </div>

      {/* Lookup Bar */}
      <form onSubmit={handleLookup} className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="SQ-102"
              className="w-full h-12 pl-11 pr-4 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-mono uppercase focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="h-12 px-6 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium hover:opacity-90 cursor-pointer"
          >
            {tx(lang, "Check", "देखें")}
          </button>
          <button
            type="button"
            onClick={syncData}
            className="w-12 h-12 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 inline-flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500 dark:text-zinc-400">
            {tx(lang, "Recent / Demo:", "हाल के / डेमो:")}
          </span>
          {quickCodes.map((code) => (
            <button
              type="button"
              key={code}
              onClick={() => {
                setInputCode(code);
                setActiveCode(code);
                syncData();
              }}
              className={`px-3 py-1 rounded-full font-mono border transition-colors cursor-pointer ${
                activeCode.toUpperCase() === code.toUpperCase()
                  ? "border-emerald-600 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400"
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </form>

      {/* Result Card */}
      {token ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h2 className="text-3xl font-semibold tracking-tight font-mono">
                  {token.code}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${meta.cls}`}
                >
                  {tx(lang, meta.en, meta.hi)}
                </span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {token.name} · {token.serviceTitle}
              </p>
            </div>
          </div>

          {/* Live Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {tx(lang, "Counter", "काउंटर")}
              </div>
              <div className="text-lg font-semibold mt-1">{token.desk}</div>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {tx(lang, "Ahead of you", "आपसे आगे")}
              </div>
              <div className="text-lg font-semibold mt-1">
                {token.status === "done" || token.status === "serving"
                  ? 0
                  : aheadCount}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {tx(lang, "Est. Wait", "अनुमानित समय")}
              </div>
              <div className="text-lg font-semibold mt-1 inline-flex items-center gap-1">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {token.status === "done"
                  ? "—"
                  : token.status === "serving"
                    ? tx(lang, "Now", "अभी")
                    : `~${Math.max(5, aheadCount * 6)}m`}
              </div>
            </div>
          </div>

          {/* Flagged Warning */}
          {token.status === "flagged" && (
            <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-amber-900 dark:text-amber-200">
                    {tx(
                      lang,
                      "Operator requested a file fix",
                      "ऑपरेटर ने फाइल सुधारने को कहा है",
                    )}
                  </div>
                  <p className="text-xs text-amber-800/80 dark:text-amber-300/80">
                    {token.rejectReason ||
                      tx(
                        lang,
                        "Please re-upload a clearer image within size limits.",
                        "कृपया स्पष्ट और सही साइज़ की फोटो दोबारा अपलोड करें।",
                      )}
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate(`/check?service=${token.serviceId}`)}
                className="h-9 px-4 rounded-full bg-amber-600 text-white text-xs font-medium inline-flex items-center gap-1.5 shrink-0 hover:bg-amber-700 cursor-pointer"
              >
                {tx(lang, "Fix Now", "अभी सुधारें")}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* QR + File Check Summary */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <TokenQrSvg value={token.code} size={116} />
            <div className="space-y-2 text-sm w-full">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {tx(lang, "Time Slot", "समय स्लॉट")}
                </span>
                <span className="font-medium">{token.slot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {tx(lang, "Readiness Score", "रेडीनेस स्कोर")}
                </span>
                <span className="font-medium">
                  {token.fileCheck?.score ?? 0}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {tx(lang, "Pre-Check Note", "प्री-चेक नोट")}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                  {token.status === "done" ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  )}
                  {token.fileCheck?.note || "Verified"}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 p-10 text-center space-y-3">
          <p className="text-sm font-medium">
            {tx(
              lang,
              `No token found for "${activeCode}"`,
              `"${activeCode}" के लिए कोई टोकन नहीं मिला`,
            )}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tx(
              lang,
              "Create a new pre-check token or try demo code SQ-102.",
              "नया प्री-चेक टोकन बनाएं या डेमो कोड SQ-102 देखें।",
            )}
          </p>
          <button
            onClick={() => navigate("/check")}
            className="mt-2 h-10 px-5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            {tx(lang, "Start Pre-Check", "प्री-चेक शुरू करें")}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
