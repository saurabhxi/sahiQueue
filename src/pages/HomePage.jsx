import React, { useState, useMemo } from "react";
import {
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  ChevronRight,
  Zap,
} from "lucide-react";
import { SERVICES, CATEGORIES } from "../data/services";
import { HeroIllustration, ServiceGlyph, tx } from "../components/Shell";

export default function HomePage({ navigate, lang }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const catOk = category === "All" || s.category === category;
      const qOk =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  return (
    <div className="space-y-24">
      {/* 1. Spacious Hero + Custom Illustration */}
      <section className="pt-4 sm:pt-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-600 dark:text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {tx(
              lang,
              "Zero sign-in · Works right in your browser",
              "बिना लॉगिन · सीधे ब्राउज़र में चलता है",
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
            {tx(
              lang,
              "Fix your documents before you join the counter.",
              "काउंटर पर जाने से पहले अपने डॉक्यूमेंट सही करें।",
            )}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg">
            {tx(
              lang,
              "Check photo sharpness, light, and KB size in seconds—then walk into your cyber cafe or Jan Seva Kendra with a verified QR token.",
              "कुछ सेकंड में फोटो की स्पष्टता, रोशनी और KB साइज़ जांचें—फिर वेरिफाइड QR टोकन के साथ साइबर कैफे या जन सेवा केंद्र पहुंचें।",
            )}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigate("/check")}
              className="h-11 px-6 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              {tx(lang, "Start Pre-Check", "प्री-चेक शुरू करें")}
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate("/check?demo=1")}
              className="h-11 px-5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              {tx(lang, "Try Live Demo", "लाइव डेमो देखें")}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroIllustration lang={lang} />
        </div>
      </section>

      {/* 2. Calm Narrative 3-Step Strip */}
      <section className="border-y border-zinc-200/80 dark:border-zinc-800/80 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              num: "01",
              title: tx(lang, "Pick your service", "अपनी सेवा चुनें"),
              desc: tx(
                lang,
                "Choose exam forms, certificates, or ID prep—each comes with its own size and framing guide.",
                "एग्जाम फॉर्म, प्रमाण-पत्र या ID चुनें—हर सेवा का अपना साइज़ और फ्रेम गाइड पहले से सेट है।",
              ),
            },
            {
              num: "02",
              title: tx(
                lang,
                "Inspect & auto-fix locally",
                "तुरंत जांचें और ऑटो-फिक्स करें",
              ),
              desc: tx(
                lang,
                "Your browser checks blur, lighting, and KB limits on-device and resizes heavy files in one click.",
                "ब्राउज़र आपके डिवाइस पर ही ब्लर, लाइट और KB चेक करता है और बड़ी फाइल को एक क्लिक में सही करता है।",
              ),
            },
            {
              num: "03",
              title: tx(
                lang,
                "Walk in with a QR token",
                "QR टोकन के साथ पहुंचें",
              ),
              desc: tx(
                lang,
                "Book a slot and track your turn live—operators receive ready files with no counter re-uploads.",
                "स्लॉट बुक करें और लाइव स्टेटस देखें—ऑपरेटर को पहले से तैयार फाइल मिलती है।",
              ),
            },
          ].map((step) => (
            <div key={step.num} className="space-y-3">
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                {step.num}
              </span>
              <h2 className="text-lg font-semibold tracking-tight">
                {step.title}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Chrome Web Store / myAadhaar Style Services Directory */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">
              {tx(lang, "Choose a service", "सेवा चुनें")}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {tx(
                lang,
                "Every tile opens a focused, one-question-at-a-time pre-check page.",
                "हर कार्ड एक अलग, साफ-सुथरे प्री-चेक पेज पर खुलता है।",
              )}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx(
                lang,
                "Search exam, PAN, caste...",
                "खोजें: एग्जाम, पैन, आय...",
              )}
              className="w-full h-10 pl-10 pr-4 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
                    : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Spacious Tile Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service) => (
            <button
              key={service.id}
              onClick={() => navigate(`/check?service=${service.id}`)}
              className="group text-left p-6 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 hover:border-emerald-500/70 dark:hover:border-emerald-500/60 transition-all flex flex-col justify-between gap-6 cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <ServiceGlyph category={service.category} />
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    {service.desk}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold text-base tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />~{service.etaMins}{" "}
                  {tx(lang, "min avg", "मिनट")} · {service.rules.photoMinKb}–
                  {service.rules.photoMaxKb} KB
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-emerald-500 transition-all" />
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm text-zinc-500">
            {tx(
              lang,
              "No matching services found.",
              "कोई मिलती-जुलती सेवा नहीं मिली।",
            )}
          </div>
        )}
      </section>

      {/* 4. Separate Workspaces Directory + Trust Strip */}
      <section className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              path: "/previews",
              badge: tx(lang, "Sample Previews", "सैंपल प्रीव्यू"),
              title: tx(
                lang,
                "Acceptable vs rejected files",
                "सही बनाम रिजेक्ट फाइल गाइड",
              ),
              desc: tx(
                lang,
                "Visual framing & KB examples before you scan.",
                "स्कैन करने से पहले सही फ्रेम और KB उदाहरण देखें।",
              ),
            },
            {
              path: "/status",
              badge: tx(lang, "Track Token", "टोकन ट्रैक करें"),
              title: tx(
                lang,
                "Check live counter turn",
                "अपना लाइव नंबर देखें",
              ),
              desc: tx(
                lang,
                "Enter your SQ token code for real-time queue status.",
                "अपना SQ कोड डालें और कतार की स्थिति जानें।",
              ),
            },
            {
              path: "/operator",
              badge: tx(lang, "Counter Workspace", "ऑपरेटर डेस्क"),
              title: tx(lang, "Operator queue desk", "काउंटर कतार प्रबंधन"),
              desc: tx(
                lang,
                "Call next, inspect flagged files, or sync live tokens.",
                "अगला टोकन बुलाएं और लाइव कतार अपडेट करें।",
              ),
            },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="text-left p-5 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors space-y-2 cursor-pointer"
            >
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {item.badge}
              </span>
              <h3 className="font-semibold text-sm flex items-center justify-between">
                {item.title}
                <ArrowRight className="w-4 h-4 text-zinc-400" />
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {item.desc}
              </p>
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-zinc-900/40 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {tx(
              lang,
              "Private by design — photos never leave your device",
              "पूरी प्राइवेसी — आपकी फोटो ब्राउज़र से बाहर नहीं जाती",
            )}
          </span>
          <span className="inline-flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {tx(
              lang,
              "Built for UP Cyber Cafes & Jan Seva Kendras",
              "UP साइबर कैफे और जन सेवा केंद्रों के लिए डिज़ाइन",
            )}
          </span>
        </div>
      </section>
    </div>
  );
}
