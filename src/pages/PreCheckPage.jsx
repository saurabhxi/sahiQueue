import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  Check,
  Sparkles,
  Download,
  Copy,
  RefreshCw,
  ShieldCheck,
  Info,
  X,
} from "lucide-react";
import { SERVICES, addQueueToken } from "../data/services";
import { ServiceGlyph, TokenQrSvg, tx } from "../components/Shell";

const SLOTS = [
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "02:30 PM",
  "04:00 PM",
];

function dataUrlSizeKb(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  return Math.max(1, Math.round((base64.length * 3) / 4 / 1024));
}

function createDemoPhoto(mode = "clean") {
  const canvas = document.createElement("canvas");
  canvas.width = mode === "clean" ? 420 : 1200;
  canvas.height = mode === "clean" ? 540 : 1500;
  const ctx = canvas.getContext("2d");

  if (mode === "blurry") {
    ctx.fillStyle = "#52525b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.filter = "blur(10px)";
    ctx.fillStyle = "#a1a1aa";
    ctx.beginPath();
    ctx.arc(canvas.width * 0.54, canvas.height * 0.36, 175, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#27272a";
    ctx.beginPath();
    ctx.ellipse(
      canvas.width * 0.54,
      canvas.height * 0.85,
      340,
      260,
      0,
      Math.PI,
      0,
    );
    ctx.fill();
    ctx.filter = "none";
    const dataUrl = canvas.toDataURL("image/png");
    return {
      dataUrl,
      name: "demo-blurry-heavy.png",
      sizeKb: dataUrlSizeKb(dataUrl),
    };
  }

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.ellipse(210, 490, 148, 120, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(168, 378);
  ctx.lineTo(210, 425);
  ctx.lineTo(252, 378);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#d9a679";
  ctx.fillRect(184, 315, 52, 70);
  ctx.fillStyle = "#e6b88a";
  ctx.beginPath();
  ctx.ellipse(210, 232, 76, 94, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.ellipse(210, 168, 80, 52, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.arc(182, 224, 6, 0, Math.PI * 2);
  ctx.arc(238, 224, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#52525b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(192, 272);
  ctx.quadraticCurveTo(210, 286, 228, 272);
  ctx.stroke();

  const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
  return {
    dataUrl,
    name: "demo-clean-passport.jpg",
    sizeKb: dataUrlSizeKb(dataUrl),
  };
}

function analyzeImage(dataUrl, sizeKb, rules) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const sampleW = Math.min(180, img.width);
      const sampleH = Math.max(
        1,
        Math.round((img.height / img.width) * sampleW),
      );
      const canvas = document.createElement("canvas");
      canvas.width = sampleW;
      canvas.height = sampleH;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

      const gray = new Float32Array(sampleW * sampleH);
      let lumSum = 0;
      for (let i = 0; i < sampleW * sampleH; i++) {
        const g =
          0.299 * data[i * 4] +
          0.587 * data[i * 4 + 1] +
          0.114 * data[i * 4 + 2];
        gray[i] = g;
        lumSum += g;
      }
      const brightness = Math.round(lumSum / (sampleW * sampleH));

      let edgeSum = 0;
      let count = 0;
      for (let y = 1; y < sampleH - 1; y++) {
        for (let x = 1; x < sampleW - 1; x++) {
          const idx = y * sampleW + x;
          const lap =
            4 * gray[idx] -
            gray[idx - 1] -
            gray[idx + 1] -
            gray[idx - sampleW] -
            gray[idx + sampleW];
          edgeSum += Math.abs(lap);
          count++;
        }
      }
      const sharpness = count ? edgeSum / count : 0;

      const blurOk = sharpness >= 5.2;
      const lightOk = brightness >= 75 && brightness <= 238;
      const sizeOk = sizeKb >= rules.photoMinKb && sizeKb <= rules.photoMaxKb;

      let score = 40;
      if (blurOk) score += 28;
      if (lightOk) score += 16;
      if (sizeOk) score += 16;

      resolve({
        width: img.width,
        height: img.height,
        sizeKb,
        brightness,
        sharpness: Number(sharpness.toFixed(1)),
        blurOk,
        lightOk,
        sizeOk,
        score: Math.min(99, score),
      });
    };
    img.src = dataUrl;
  });
}

function autoFixImage(dataUrl, rules) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const {
        targetWidth: targetW,
        targetHeight: targetH,
        targetMaxKb,
      } = rules;
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetW, targetH);

      const scale = Math.max(targetW / img.width, targetH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(
        img,
        (targetW - drawW) / 2,
        (targetH - drawH) / 2,
        drawW,
        drawH,
      );

      let quality = 0.88;
      let out = canvas.toDataURL("image/jpeg", quality);
      while (dataUrlSizeKb(out) > targetMaxKb && quality > 0.35) {
        quality -= 0.08;
        out = canvas.toDataURL("image/jpeg", quality);
      }

      resolve({ dataUrl: out, sizeKb: dataUrlSizeKb(out) });
    };
    img.src = dataUrl;
  });
}

export default function PreCheckPage({ navigate, queryParams, lang }) {
  const initialServiceId = queryParams.get("service");
  const isDemo = queryParams.get("demo") === "1";

  const [step, setStep] = useState(initialServiceId || isDemo ? 2 : 1);
  const [serviceId, setServiceId] = useState(
    SERVICES.some((s) => s.id === initialServiceId)
      ? initialServiceId
      : SERVICES[0].id,
  );
  const [fileData, setFileData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [fixing, setFixing] = useState(false);
  const [wasAutoFixed, setWasAutoFixed] = useState(false);
  const [applicantName, setApplicantName] = useState(
    isDemo ? "Demo Applicant" : "",
  );
  const [slot, setSlot] = useState(SLOTS[1]);
  const [issuedToken, setIssuedToken] = useState(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef(null);

  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

  const runAnalysis = async (dataUrl, name, sizeKb, autoFixed = false) => {
    setFileData({ dataUrl, name, sizeKb });
    setWasAutoFixed(autoFixed);
    const res = await analyzeImage(dataUrl, sizeKb, service.rules);
    setAnalysis(res);
  };

  useEffect(() => {
    if (isDemo && !fileData) {
      const demo = createDemoPhoto("blurry");
      runAnalysis(demo.dataUrl, demo.name, demo.sizeKb, false);
      setStep(3);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDemo]);

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const kb = Math.max(1, Math.round(file.size / 1024));
      await runAnalysis(reader.result, file.name, kb, false);
      setStep(3);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadDemo = async (mode) => {
    const demo = createDemoPhoto(mode);
    await runAnalysis(demo.dataUrl, demo.name, demo.sizeKb, false);
    setStep(3);
  };

  const handleAutoFix = async () => {
    if (!fileData) return;
    setFixing(true);
    const fixed = await autoFixImage(fileData.dataUrl, service.rules);
    await runAnalysis(
      fixed.dataUrl,
      `sahiqueue-fixed-${service.id}.jpg`,
      fixed.sizeKb,
      true,
    );
    setFixing(false);
  };

  const handleBookToken = (e) => {
    e.preventDefault();
    const cleanPass =
      analysis && analysis.blurOk && analysis.lightOk && analysis.sizeOk;
    const { token } = addQueueToken({
      name: applicantName.trim() || "Walk-in Citizen",
      serviceId: service.id,
      serviceTitle: service.title,
      desk: service.desk,
      slot,
      status: cleanPass ? "waiting" : "flagged",
      fileCheck: analysis
        ? {
            score: analysis.score,
            sizeKb: analysis.sizeKb,
            blurOk: analysis.blurOk,
            lightOk: analysis.lightOk,
            sizeOk: analysis.sizeOk,
            note: cleanPass
              ? "Pre-checked & ready"
              : "Needs quick counter check",
          }
        : {
            score: 70,
            sizeKb: 0,
            blurOk: true,
            lightOk: true,
            sizeOk: true,
            note: "Skipped upload",
          },
      rejectReason: cleanPass
        ? ""
        : "Flagged during pre-check — review before upload.",
    });
    setIssuedToken(token);
    setStep(5);
  };

  const handleCopyCode = () => {
    if (!issuedToken) return;
    navigator.clipboard?.writeText(issuedToken.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const totalSteps = 5;
  const progress = Math.round((step / totalSteps) * 100);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-10 space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            {tx(
              lang,
              `Step ${step} of ${totalSteps}`,
              `चरण ${step} / ${totalSteps}`,
            )}
          </span>
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {service.short}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <div key="step-1" className="step-enter space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {tx(
                lang,
                "What are you applying for today?",
                "आज आप किस सेवा के लिए आवेदन कर रहे हैं?",
              )}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {tx(
                lang,
                "We’ll load the matching photo size and quality rules.",
                "हम उसी सेवा के हिसाब से फोटो साइज़ और क्वालिटी नियम सेट कर देंगे।",
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {SERVICES.map((s) => {
              const selected = s.id === serviceId;
              return (
                <button
                  key={s.id}
                  onClick={() => setServiceId(s.id)}
                  className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                    selected
                      ? "border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/30 dark:border-emerald-500"
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <ServiceGlyph category={s.category} className="w-9 h-9" />
                  <div className="min-w-0">
                    <div className="font-medium text-sm">{s.title}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      {s.rules.photoMinKb}–{s.rules.photoMaxKb} KB · {s.desk}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(2)}
              className="h-11 px-6 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
            >
              {tx(lang, "Continue", "आगे बढ़ें")}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div key="step-2" className="step-enter space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {tx(
                lang,
                "Add your photo or try a sample.",
                "अपनी फोटो चुनें या सैंपल आज़माएं।",
              )}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {tx(
                lang,
                `Target for ${service.short}: ${service.rules.photoMinKb}–${service.rules.photoMaxKb} KB (${service.rules.ratioLabel}). Checked locally on your device.`,
                `${service.short} के लिए लक्ष्य: ${service.rules.photoMinKb}–${service.rules.photoMaxKb} KB। जांच आपके डिवाइस पर ही होती है।`,
              )}
            </p>
          </div>

          <div
            onClick={() => fileRef.current?.click()}
            className="rounded-3xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors p-10 text-center space-y-4 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto text-zinc-700 dark:text-zinc-300">
              <Upload className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">
                {tx(
                  lang,
                  "Click to pick a JPG or PNG photo",
                  "JPG या PNG फोटो चुनने के लिए क्लिक करें",
                )}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {tx(
                  lang,
                  "Nothing is uploaded to any server",
                  "कोई भी फोटो सर्वर पर अपलोड नहीं होती",
                )}
              </p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFilePick}
              className="hidden"
            />
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 space-y-3">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {tx(
                lang,
                "No file handy? Test with an instant demo photo:",
                "अभी फोटो नहीं है? तुरंत डेमो सैंपल से टेस्ट करें:",
              )}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => handleLoadDemo("blurry")}
                className="px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-emerald-500 transition-colors cursor-pointer"
              >
                {tx(
                  lang,
                  "Try Heavy / Blurry Photo",
                  "खराब / भारी फोटो टेस्ट करें",
                )}
              </button>
              <button
                onClick={() => handleLoadDemo("clean")}
                className="px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-emerald-500 transition-colors cursor-pointer"
              >
                {tx(
                  lang,
                  "Try Clean Passport Photo",
                  "सही पासपोर्ट फोटो टेस्ट करें",
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="h-10 px-4 rounded-full text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {tx(lang, "Back", "पीछे")}
            </button>
            {fileData && (
              <button
                onClick={() => setStep(3)}
                className="h-11 px-6 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                {tx(lang, "View Report", "रिपोर्ट देखें")}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {step === 3 && fileData && analysis && (
        <div key="step-3" className="step-enter space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {analysis.blurOk && analysis.lightOk && analysis.sizeOk
                ? tx(
                    lang,
                    "Looking sharp and counter-ready.",
                    "फोटो स्पष्ट है और काउंटर के लिए तैयार है।",
                  )
                : tx(
                    lang,
                    "A quick fix will prevent rejection.",
                    "छोटा-सा सुधार रिजेक्शन से बचा लेगा।",
                  )}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {service.rules.formatNote}
            </p>
          </div>

          <div className="grid sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 preview-grid flex flex-col items-center gap-3">
              <img
                src={fileData.dataUrl}
                alt="Pre-check preview"
                className="w-40 h-48 object-cover rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white"
              />
              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                {analysis.width} × {analysis.height}px · {analysis.sizeKb} KB
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex items-center justify-between">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tx(lang, "Readiness Score", "रेडीनेस स्कोर")}
                  </div>
                  <div className="text-2xl font-semibold mt-0.5">
                    {analysis.score}%
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    analysis.score >= 85
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300"
                  }`}
                >
                  {analysis.score >= 85
                    ? tx(lang, "Ready", "तैयार")
                    : tx(lang, "Needs Fix", "सुधार जरूरी")}
                </span>
              </div>

              {[
                {
                  label: tx(lang, "File Size (KB)", "फाइल साइज़ (KB)"),
                  ok: analysis.sizeOk,
                  detail: `${analysis.sizeKb} KB (${tx(lang, "target", "लक्ष्य")} ${service.rules.photoMinKb}–${service.rules.photoMaxKb} KB)`,
                },
                {
                  label: tx(lang, "Sharpness / Focus", "स्पष्टता / फोकस"),
                  ok: analysis.blurOk,
                  detail: analysis.blurOk
                    ? tx(lang, "Clear edges detected", "स्पष्ट किनारें मिलीं")
                    : tx(
                        lang,
                        "Soft or blurred — retake in better focus",
                        "थोड़ी धुंधली — बेहतर फोकस में लें",
                      ),
                },
                {
                  label: tx(lang, "Lighting Balance", "रोशनी का संतुलन"),
                  ok: analysis.lightOk,
                  detail: analysis.lightOk
                    ? tx(lang, "Even indoor light", "संतुलित रोशनी")
                    : tx(
                        lang,
                        "Too dark or harsh flash",
                        "बहुत कम रोशनी या तेज़ फ्लैश",
                      ),
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-medium">{row.label}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {row.detail}
                    </div>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      row.ok
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {row.ok ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Info className="w-3.5 h-3.5" />
                    )}
                  </span>
                </div>
              ))}

              <div className="flex flex-wrap gap-2.5 pt-2">
                {!analysis.sizeOk && (
                  <button
                    onClick={handleAutoFix}
                    disabled={fixing}
                    className="h-10 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {fixing
                      ? tx(lang, "Optimizing...", "सही किया जा रहा है...")
                      : tx(
                          lang,
                          `Auto-Resize to ≤${service.rules.targetMaxKb} KB`,
                          `≤${service.rules.targetMaxKb} KB में ऑटो-फिक्स करें`,
                        )}
                  </button>
                )}

                {wasAutoFixed && (
                  <a
                    href={fileData.dataUrl}
                    download={fileData.name}
                    className="h-10 px-4 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {tx(lang, "Download Fixed JPG", "फिक्स JPG डाउनलोड करें")}
                  </a>
                )}

                <button
                  onClick={() => setStep(2)}
                  className="h-10 px-4 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 inline-flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {tx(lang, "Change Photo", "दूसरी फोटो चुनें")}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(2)}
              className="h-10 px-4 rounded-full text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {tx(lang, "Back", "पीछे")}
            </button>
            <button
              onClick={() => setStep(4)}
              className="h-11 px-6 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
            >
              {tx(lang, "Book Counter Slot", "काउंटर स्लॉट चुनें")}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <form
          key="step-4"
          onSubmit={handleBookToken}
          className="step-enter space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {tx(
                lang,
                "Reserve your counter slot.",
                "अपना काउंटर स्लॉट चुनें।",
              )}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {tx(
                lang,
                "No OTP or password needed for this demo.",
                "इस डेमो के लिए कोई OTP या पासवर्ड नहीं चाहिए।",
              )}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {tx(lang, "Applicant Name", "आवेदक का नाम")}
              </label>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder={tx(
                  lang,
                  "e.g. Saurabh Sharma",
                  "जैसे: सौरभ शर्मा",
                )}
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-base focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {tx(
                  lang,
                  `Preferred Time (${service.desk})`,
                  `सुविधाजनक समय (${service.desk})`,
                )}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {SLOTS.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setSlot(s)}
                    className={`h-11 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      slot === s
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-500"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-2">
              <div className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                {tx(
                  lang,
                  "Carry along for faster counter filing:",
                  "काउंटर पर साथ रखें:",
                )}
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                {service.checklist.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(fileData ? 3 : 2)}
              className="h-10 px-4 rounded-full text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {tx(lang, "Back", "पीछे")}
            </button>
            <button
              type="submit"
              className="h-11 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {tx(lang, "Generate QR Token", "QR टोकन बनाएं")}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {step === 5 && issuedToken && (
        <div key="step-5" className="step-enter space-y-8">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  {tx(
                    lang,
                    "Token Added to Live Queue",
                    "टोकन लाइव कतार में जुड़ गया",
                  )}
                </span>
                <h1 className="text-3xl font-semibold tracking-tight">
                  {issuedToken.code}
                </h1>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {issuedToken.name} · {issuedToken.serviceTitle}
                </p>
              </div>
              <button
                onClick={handleCopyCode}
                className="h-9 px-3.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copied
                  ? tx(lang, "Copied", "कॉपी हुआ")
                  : tx(lang, "Copy ID", "कोड कॉपी")}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 py-4 border-y border-zinc-100 dark:border-zinc-800">
              <TokenQrSvg value={issuedToken.code} size={132} />
              <div className="grid grid-cols-2 gap-4 w-full text-sm">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tx(lang, "Counter", "काउंटर")}
                  </div>
                  <div className="font-medium mt-0.5">{issuedToken.desk}</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tx(lang, "Time Slot", "समय स्लॉट")}
                  </div>
                  <div className="font-medium mt-0.5">{issuedToken.slot}</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tx(lang, "Pre-Check", "प्री-चेक")}
                  </div>
                  <div className="font-medium mt-0.5">
                    {issuedToken.status === "waiting"
                      ? tx(lang, "Passed", "पास")
                      : tx(lang, "Needs review", "जांच बाकी")}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tx(lang, "File Size", "फाइल साइज़")}
                  </div>
                  <div className="font-medium mt-0.5">
                    {issuedToken.fileCheck?.sizeKb || "—"} KB
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/status?code=${issuedToken.code}`)}
                className="h-11 px-5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                {tx(lang, "Track Live Status", "लाइव स्टेटस देखें")}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate("/operator")}
                className="h-11 px-5 rounded-full border border-zinc-200 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {tx(lang, "See in Operator Desk", "ऑपरेटर डेस्क में देखें")}
              </button>
              <button
                onClick={() => {
                  setStep(1);
                  setFileData(null);
                  setAnalysis(null);
                  setIssuedToken(null);
                  setApplicantName("");
                }}
                className="h-11 px-4 rounded-full text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
                {tx(lang, "New Check", "नया प्री-चेक")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
