import React, { useMemo, useState } from "react";
import { CheckCircle2, RefreshCw, Search, Users } from "lucide-react";

const STATUS_BADGE = {
  Waiting: "bg-[#FEF5E7] text-[#C4771A] border-[#F0CC98]",
  Serving: "bg-[#E8F6F0] text-[#0A6E4D] border-[#A9DECB]",
  Completed: "bg-[#F1F5F9] text-[#64748B] border-[#DCE3EC]",
  Flagged: "bg-[#FDEEEE] text-[#C93B3B] border-[#EEB8B8]",
};

export default function OperatorDashboard({
  tokens,
  onUpdateStatus,
  onResetQueue,
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const counts = useMemo(
    () => ({
      waiting: tokens.filter((t) => t.status === "Waiting").length,
      serving: tokens.filter((t) => t.status === "Serving").length,
      completed: tokens.filter((t) => t.status === "Completed").length,
    }),
    [tokens],
  );

  const visibleTokens = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tokens.filter((item) => {
      const matchFilter = filter === "All" || item.status === filter;
      const matchQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [tokens, query, filter]);

  return (
    <div className="flex flex-col rounded-2xl border border-[#DCE3EC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#285B8F] uppercase">
            <Users className="h-3.5 w-3.5" />
            Operator Counter Dashboard
          </span>
          <h3 className="mt-1 text-lg font-bold text-[#0F2744]">
            Live Pre-Verified Queue
          </h3>
        </div>
        <button
          type="button"
          onClick={onResetQueue}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE3EC] bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#285B8F]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reset Demo
        </button>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] p-3">
          <div className="text-xs font-medium text-[#64748B]">Waiting</div>
          <div className="mt-0.5 font-mono text-2xl font-bold text-[#C4771A]">
            {counts.waiting}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] p-3">
          <div className="text-xs font-medium text-[#64748B]">Serving</div>
          <div className="mt-0.5 font-mono text-2xl font-bold text-[#0E9367]">
            {counts.serving}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] p-3">
          <div className="text-xs font-medium text-[#64748B]">Done</div>
          <div className="mt-0.5 font-mono text-2xl font-bold text-[#0F2744]">
            {counts.completed}
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search token ID or name..."
            className="w-full rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] py-2 pr-3 pl-9 text-sm text-[#1E293B] outline-none focus:border-[#285B8F]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["All", "Waiting", "Serving", "Completed"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                filter === tab
                  ? "border-[#0F2744] bg-[#0F2744] text-white"
                  : "border-[#DCE3EC] bg-white text-[#64748B] hover:border-[#285B8F]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto">
        {visibleTokens.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DCE3EC] p-8 text-center text-sm text-[#64748B]">
            Is filter ke liye koi token nahi mila.
          </div>
        ) : (
          visibleTokens.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FC]/60 p-3.5 transition hover:border-[#285B8F]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[#0F2744]">
                      {item.id}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                        STATUS_BADGE[item.status] || STATUS_BADGE.Waiting
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="font-mono text-xs text-[#0A6E4D]">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#1E293B]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#64748B]">
                    {item.service} • ETA{" "}
                    <span className="font-mono">{item.slotTime}</span> •{" "}
                    {item.counter}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {item.status === "Waiting" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "Serving")}
                      className="cursor-pointer rounded-lg bg-[#0F2744] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B3B61]"
                    >
                      Call
                    </button>
                  )}
                  {item.status === "Serving" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "Completed")}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#0E9367] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0A6E4D]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Done
                    </button>
                  )}
                  {item.status !== "Completed" && item.status !== "Flagged" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "Flagged")}
                      className="cursor-pointer rounded-lg border border-[#EEB8B8] bg-[#FDEEEE] px-2.5 py-1.5 text-xs font-semibold text-[#C93B3B]"
                    >
                      Flag
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="mt-4 text-xs text-[#64748B]">
        Same browser mein issued tokens{" "}
        <code className="font-mono">localStorage</code> ke zariye refresh ke
        baad bhi saved rehte hain.
      </p>
    </div>
  );
}
