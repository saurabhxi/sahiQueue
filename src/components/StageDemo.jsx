import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Square } from "lucide-react";
import CitizenPortal from "./CitizenPortal";
import OperatorDashboard from "./OperatorDashboard";

const STAGE_STEPS = [
  {
    start: 0,
    end: 15,
    presetId: "blur",
    title: "0–15s: Blurry scan blocked before queue",
  },
  {
    start: 15,
    end: 30,
    presetId: "mismatch",
    title: "15–30s: DOB & name mismatch caught",
  },
  {
    start: 30,
    end: 45,
    presetId: "pass",
    title: "30–45s: Clean docs → QR Token synced!",
  },
];

export default function StageDemo({
  tokens,
  onIssueToken,
  onUpdateStatus,
  onResetQueue,
  autoStartSignal,
}) {
  const [viewMode, setViewMode] = useState("split");
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [externalRun, setExternalRun] = useState(null);
  const lastStepRef = useRef(-1);

  const activeStepIndex = elapsed >= 30 ? 2 : elapsed >= 15 ? 1 : 0;

  useEffect(() => {
    if (!autoStartSignal) return;
    setViewMode("split");
    setElapsed(0);
    lastStepRef.current = -1;
    setIsPlaying(true);
  }, [autoStartSignal]);

  useEffect(() => {
    if (!isPlaying) return undefined;

    if (lastStepRef.current !== activeStepIndex) {
      lastStepRef.current = activeStepIndex;
      setExternalRun({
        presetId: STAGE_STEPS[activeStepIndex].presetId,
        nonce: Date.now() + activeStepIndex,
      });
    }

    const id = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= 45) {
          setIsPlaying(false);
          return 45;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isPlaying, activeStepIndex]);

  const handleStop = () => {
    setIsPlaying(false);
    setElapsed(0);
    lastStepRef.current = -1;
  };

  const handleTogglePlay = () => {
    if (elapsed >= 45) {
      setElapsed(0);
      lastStepRef.current = -1;
    }
    setViewMode("split");
    setIsPlaying((v) => !v);
  };

  return (
    <section id="demo" className="relative z-20 -mt-12 px-4 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 rounded-2xl border border-[#DCE3EC] bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold text-[#0F2744] sm:text-2xl">
                  Interactive 45-Second Live Stage Demo
                </h2>
                <span className="rounded-full border border-[#A9DECB] bg-[#E8F6F0] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0A6E4D]">
                  Offline Mock Ready
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                {isPlaying
                  ? STAGE_STEPS[activeStepIndex].title
                  : "Left mein citizen pre-check karein; right mein operator dashboard turant update hoga."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0E9367] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0A6E4D]"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                {isPlaying
                  ? "Pause"
                  : elapsed > 0 && elapsed < 45
                    ? "Resume"
                    : "Auto-Demo (45s)"}
              </button>
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#285B8F]"
              >
                <Square className="h-3.5 w-3.5" />
                Stop
              </button>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#0E9367] transition-all duration-500"
              style={{ width: `${Math.round((elapsed / 45) * 100)}%` }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: "split", label: "Split Stage View" },
                { key: "citizen", label: "Citizen Portal" },
                { key: "operator", label: "Operator Dashboard" },
              ].map((mode) => (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => setViewMode(mode.key)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === mode.key
                      ? "border-[#0F2744] bg-[#0F2744] text-white"
                      : "border-[#DCE3EC] bg-[#F7F9FC] text-[#64748B] hover:border-[#285B8F]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-[#64748B]">
              {elapsed}s / 45s
            </span>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-5 ${
            viewMode === "split" ? "lg:grid-cols-2" : "mx-auto max-w-3xl"
          }`}
        >
          {(viewMode === "split" || viewMode === "citizen") && (
            <CitizenPortal
              onIssueToken={onIssueToken}
              externalRun={externalRun}
            />
          )}
          {(viewMode === "split" || viewMode === "operator") && (
            <OperatorDashboard
              tokens={tokens}
              onUpdateStatus={onUpdateStatus}
              onResetQueue={onResetQueue}
            />
          )}
        </div>
      </div>
    </section>
  );
}
