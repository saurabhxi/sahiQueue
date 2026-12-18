import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Upload,
  XCircle,
} from "lucide-react";
import { DEMO_PRESETS, SERVICE_TYPES } from "../data/mockData";
import {
  analyzeImageSharpness,
  buildQrMatrix,
  formatSlotTime,
} from "../utils/qrGenerator";

function QrMatrixSvg({ value }) {
  const matrix = useMemo(() => buildQrMatrix(value, 21), [value]);
  const size = matrix.length;
  const pad = 2;

  return (
    <svg
      viewBox={`0 0 ${size + pad * 2} ${size + pad * 2}`}
      className="h-28 w-28 rounded-xl border border-[#DCE3EC] bg-white p-1"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`QR code for ${value}`}
    >
      <rect width={size + pad * 2} height={size + pad * 2} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c + pad}
              y={r + pad}
              width="1"
              height="1"
              fill="#0F2744"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

export default function CitizenPortal({ onIssueToken, externalRun }) {
  const [presetKey, setPresetKey] = useState("pass");
  const [service, setService] = useState(SERVICE_TYPES[0]);
  const [applicantName, setApplicantName] = useState(
    DEMO_PRESETS.pass.applicantName,
  );
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);
  const [copied, setCopied] = useState(false);
  const [uploadInfo, setUploadInfo] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const timerRef = useRef(null);
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const executeCheck = (targetKey, overrides = {}) => {
    const base = DEMO_PRESETS[targetKey] || DEMO_PRESETS.pass;
    if (timerRef.current) clearTimeout(timerRef.current);

    setScanning(true);
    setResult(null);
    setIssuedTicket(null);
    setCopied(false);

    timerRef.current = setTimeout(() => {
      const activeName = overrides.name ?? base.applicantName;
      const activeService = overrides.service ?? base.service;
      const effectiveScore =
        overrides.customScore !== undefined
          ? overrides.customScore
          : base.scanScore;
      const isBlurOverride =
        overrides.customScore !== undefined && overrides.customScore < 65;

      const finalStatus = isBlurOverride ? "RETRY_BLUR" : base.status;
      const checks = base.checks.map((item, idx) => {
        if (idx === 0 && overrides.customScore !== undefined) {
          return {
            field: "Uploaded Image Clarity",
            expected: ">= 65/100",
            found: `${overrides.customScore}/100 (${isBlurOverride ? "Too blurry" : "Clear"})`,
            status: isBlurOverride ? "warn" : "pass",
          };
        }
        return item;
      });

      const computed = {
        ...base,
        applicantName: activeName,
        service: activeService,
        scanScore: effectiveScore,
        status: finalStatus,
        checks,
        summary: isBlurOverride
          ? `Uploaded scan blurry hai (${effectiveScore}/100). Clear daylight photo dubara upload karein.`
          : base.summary,
      };

      setResult(computed);
      setScanning(false);

      if (finalStatus === "VERIFIED") {
        const tokenObj = onIssueToken({
          name: activeName,
          service: activeService,
          score: effectiveScore,
          slotTime: formatSlotTime(14),
          counter: "Counter 1",
          status: "Waiting",
        });
        setIssuedTicket(tokenObj);
      }
    }, 550);
  };

  useEffect(() => {
    if (!externalRun || !externalRun.nonce) return;
    const preset = DEMO_PRESETS[externalRun.presetId];
    if (!preset) return;
    setPresetKey(preset.id);
    setApplicantName(preset.applicantName);
    setService(preset.service);
    setUploadInfo(null);
    executeCheck(preset.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalRun?.nonce]);

  const handleSelectPreset = (key) => {
    const preset = DEMO_PRESETS[key];
    setPresetKey(key);
    setApplicantName(preset.applicantName);
    setService(preset.service);
    setUploadError("");
    setResult(null);
    setIssuedTicket(null);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError("");

    if (!file.type.startsWith("image/")) {
      setUploadError("Sirf JPG, PNG ya WebP image file upload karein.");
      return;
    }

    try {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      const info = await analyzeImageSharpness(file);
      previewUrlRef.current = info.previewUrl;
      setUploadInfo(info);
      setResult(null);
      setIssuedTicket(null);
    } catch {
      setUploadError(
        "Local image analyze nahi ho payi — doosri image try karein.",
      );
    }
  };

  const handleCopyToken = async () => {
    if (!issuedTicket?.id) return;
    try {
      await navigator.clipboard.writeText(issuedTicket.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const statusTone =
    result?.status === "VERIFIED"
      ? {
          bg: "bg-[#E8F6F0]",
          border: "border-[#A9DECB]",
          text: "text-[#0A6E4D]",
          badge: "TOKEN ISSUED",
          Icon: CheckCircle2,
        }
      : result?.status === "BLOCKED"
        ? {
            bg: "bg-[#FDEEEE]",
            border: "border-[#EEB8B8]",
            text: "text-[#C93B3B]",
            badge: "TOKEN BLOCKED",
            Icon: XCircle,
          }
        : {
            bg: "bg-[#FEF5E7]",
            border: "border-[#F0CC98]",
            text: "text-[#C4771A]",
            badge: "BLUR RETRY",
            Icon: AlertTriangle,
          };

  return (
    <div className="flex flex-col rounded-2xl border border-[#DCE3EC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
            <FileText className="h-3.5 w-3.5" />
            Citizen Pre-Check Portal
          </span>
          <h3 className="mt-1 text-lg font-bold text-[#0F2744]">
            Upload & Verify Before Visiting
          </h3>
        </div>
        <span className="rounded-full border border-[#A9DECB] bg-[#E8F6F0] px-3 py-1 font-mono text-xs font-semibold text-[#0A6E4D]">
          Client-Side
        </span>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {Object.values(DEMO_PRESETS).map((preset) => {
          const active = presetKey === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset.id)}
              className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition ${
                active
                  ? "border-[#0F2744] bg-[#0F2744] text-white"
                  : "border-[#DCE3EC] bg-[#F7F9FC] text-[#1E293B] hover:border-[#285B8F]"
              }`}
            >
              <div className="text-sm font-semibold">{preset.label}</div>
              <div
                className={`mt-0.5 text-xs ${active ? "text-slate-300" : "text-[#64748B]"}`}
              >
                {preset.shortDesc}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-semibold text-[#64748B]">
            Applicant Name
          </span>
          <input
            type="text"
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            className="w-full rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1E293B] outline-none focus:border-[#285B8F]"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-semibold text-[#64748B]">
            Form / Service
          </span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1E293B] outline-none focus:border-[#285B8F]"
          >
            {SERVICE_TYPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 rounded-xl border border-dashed border-[#DCE3EC] bg-[#F7F9FC] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <div className="font-semibold text-[#0F2744]">
              Optional: Local Image Blur Check
            </div>
            <p className="text-xs text-[#64748B]">
              Real photo browser canvas par test hoti hai — kahin upload nahi
              hoti.
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2744] hover:border-[#285B8F]"
          >
            <Upload className="h-3.5 w-3.5" />
            Choose Image
          </button>
        </div>

        {uploadError && (
          <p className="mt-2 text-xs font-medium text-[#C93B3B]">
            {uploadError}
          </p>
        )}

        {uploadInfo && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#DCE3EC] bg-white p-3">
            <img
              src={uploadInfo.previewUrl}
              alt="Uploaded document preview"
              className="h-14 w-20 rounded-lg border border-[#E2E8F0] object-cover"
            />
            <div className="min-w-0 flex-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0F2744]">
                  {uploadInfo.width}×{uploadInfo.height}px •{" "}
                  {uploadInfo.fileSizeKB} KB
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono font-semibold ${
                    uploadInfo.isBlurry
                      ? "bg-[#FEF5E7] text-[#C4771A]"
                      : "bg-[#E8F6F0] text-[#0A6E4D]"
                  }`}
                >
                  Sharpness {uploadInfo.score}/100
                </span>
              </div>
              <p className="mt-1 text-[#64748B]">{uploadInfo.note}</p>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={scanning}
        onClick={() =>
          executeCheck(presetKey, {
            name: applicantName.trim() || DEMO_PRESETS[presetKey].applicantName,
            service,
            customScore: uploadInfo ? uploadInfo.score : undefined,
          })
        }
        className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1B3B61] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {scanning ? (
          <>
            <RefreshCw className="h-4 w-4 animate-spin" />
            Checking Clarity & Cross-Doc Rules...
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4 text-[#6EE7B7]" />
            Run Pre-Check & Generate Slot
          </>
        )}
      </button>

      {result && (
        <div className="mt-5 space-y-4">
          <div
            className={`rounded-xl border p-4 ${statusTone.bg} ${statusTone.border}`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex items-center gap-2 text-sm font-bold ${statusTone.text}`}
              >
                <statusTone.Icon className="h-4 w-4 shrink-0" />
                {statusTone.badge}
              </div>
              <span className="font-mono text-xs font-semibold text-[#1E293B]">
                Score: {result.scanScore}/100
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#1E293B]">{result.summary}</p>
          </div>

          <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#DCE3EC] bg-white">
            {result.checks.map((chk) => (
              <div
                key={chk.field}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0F2744]">
                    {chk.field}
                  </div>
                  <div className="text-xs text-[#64748B]">
                    Expected: {chk.expected}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <span className="font-mono text-xs text-[#1E293B]">
                    {chk.found}
                  </span>
                  {chk.status === "pass" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E9367]" />
                  ) : chk.status === "fail" ? (
                    <XCircle className="h-4 w-4 shrink-0 text-[#C93B3B]" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#C4771A]" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {issuedTicket && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#A9DECB] bg-[#E8F6F0]/60 p-4 sm:flex-row">
              <QrMatrixSvg value={issuedTicket.id} />
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A6E4D]">
                  <QrCode className="h-3.5 w-3.5" />
                  Smart Virtual Queue Ticket
                </div>
                <div className="mt-1 flex items-center justify-center gap-2 sm:justify-start">
                  <span className="font-mono text-2xl font-extrabold text-[#0F2744]">
                    {issuedTicket.id}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyToken}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#A9DECB] bg-white px-2 py-1 text-xs font-semibold text-[#0A6E4D]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-[#1E293B] sm:justify-start">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#0E9367]" />
                    ETA:{" "}
                    <strong className="font-mono">
                      {issuedTicket.slotTime}
                    </strong>
                  </span>
                  <span>
                    Desk: <strong>{issuedTicket.counter}</strong>
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#0A6E4D]">
                  Token Operator Counter Dashboard mein turant sync ho chuka
                  hai.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
