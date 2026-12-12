"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Filter,
  MoreVertical,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { SemanticBadge, UserAvatar } from "@/components/ui/Badge";
import { DealItem } from "@/types/notenest";

const MOMENTUM_BADGE: Record<DealItem["momentum"], "green" | "yellow" | "red" | "blue" | "pink"> = {
  Good: "green",
  Medium: "yellow",
  High: "red",
  Won: "blue",
  Lost: "pink",
};

const SCORE_BADGE = (score: number): "blue" | "pink" | "red" | "green" | "yellow" => {
  if (score >= 90) return "blue";
  if (score >= 85) return "green";
  if (score >= 80) return "purple" as unknown as "pink";
  if (score >= 65) return "red";
  return "yellow";
};

export function DealsView() {
  const { deals, updateDealStage, sendAiPrompt } = useWorkspace();
  const [query, setQuery] = useState("");
  const [momentumFilter, setMomentumFilter] = useState("All");
  const [selectedDeal, setSelectedDeal] = useState<DealItem | null>(null);

  const filtered = deals.filter((d) => {
    if (momentumFilter !== "All" && d.momentum !== momentumFilter) return false;
    if (
      query.trim() &&
      !d.name.toLowerCase().includes(query.toLowerCase()) &&
      !d.owner.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const stageSummary = [
    { label: "Open Deals", amount: "$124,500", count: 18 },
    { label: "Appointment Scheduled", amount: "$38,200", count: 6 },
    { label: "Qualified to Buy", amount: "52,800", count: 8 },
    { label: "Presentation Scheduled", amount: "$41,000", count: 5 },
    { label: "Contract Sent", amount: "$18,900", count: 3 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-5"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-[40px] w-[240px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
            <Search className="size-4 text-[var(--text-tertiary)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deals..."
              className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              setMomentumFilter((m) =>
                m === "All" ? "Good" : m === "Good" ? "High" : "All"
              )
            }
            className="inline-flex h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
          >
            <Filter className="size-4 text-[var(--text-tertiary)]" />
            <span>{momentumFilter === "All" ? "Filter" : `Momentum: ${momentumFilter}`}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => sendAiPrompt("Analyze my Sales Pipeline deal momentum")}
          className="inline-flex h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)]"
        >
          <span>Sales Pipeline</span>
          <ChevronDown className="size-4 text-[var(--text-tertiary)]" />
        </button>
      </div>

      {/* 5 Stage KPI Bar (Figma 14325:114319) */}
      <div
        className="grid gap-4 rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 sm:grid-cols-2 lg:grid-cols-5"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        {stageSummary.map((s, idx) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border-[var(--border-disabled)] lg:border-r lg:pr-4 lg:last:border-r-0"
          >
            <div className="text-[13px] text-[var(--text-tertiary)]">{s.label}</div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {s.amount}
              </span>
              <span className="rounded-full border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {String(s.count).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Deals Data Table */}
      <div
        className="overflow-hidden rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)]"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-[13px]">
            <thead className="border-b border-[var(--border-disabled)] bg-[var(--bg-primary)] text-[12px] text-[var(--text-tertiary)]">
              <tr>
                <th className="px-4 py-3 font-medium">Deal Name</th>
                <th className="px-4 py-3 font-medium">Momentum</th>
                <th className="px-4 py-3 font-medium">Stage</th>
                <th className="px-4 py-3 font-medium">Deal Owner</th>
                <th className="px-4 py-3 font-medium">Scorecard Avg</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Close Date</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-disabled)]">
              {filtered.map((deal, idx) => (
                <motion.tr
                  key={deal.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedDeal(deal)}
                  className="cursor-pointer transition-colors hover:bg-[var(--bg-primary-hover)]"
                >
                  <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">
                    {deal.name}
                  </td>
                  <td className="px-4 py-3.5">
                    <SemanticBadge variant={MOMENTUM_BADGE[deal.momentum]} bordered={false}>
                      {deal.momentum}
                    </SemanticBadge>
                  </td>
                  <td
                    className="px-4 py-3.5 text-[var(--text-secondary)]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={deal.stage}
                      onChange={(e) =>
                        updateDealStage(deal.id, e.target.value as DealItem["stage"])
                      }
                      className="rounded-[6px] border border-transparent bg-transparent py-1 text-[13px] text-[var(--text-primary)] hover:border-[var(--border-secondary)] focus:outline-none"
                    >
                      <option>Appointment Scheduled</option>
                      <option>Qualified to Buy</option>
                      <option>Open Deal</option>
                      <option>Presentation Scheduled</option>
                      <option>Decision Maker Bought In</option>
                      <option>Contract Sent</option>
                      <option>Closed Won</option>
                      <option>Closed Lost</option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <UserAvatar
                        src={deal.ownerAvatar}
                        name={deal.owner}
                        initials={deal.ownerInitials}
                        size={26}
                        bgColor="#72b9f1"
                      />
                      <span className="text-[var(--text-primary)]">{deal.owner}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <SemanticBadge variant={SCORE_BADGE(deal.scorecardAvg)}>
                      {deal.scorecardAvg}%
                    </SemanticBadge>
                  </td>
                  <td
                    className="px-4 py-3.5 font-semibold"
                    style={{ color: deal.amountColor }}
                  >
                    ${deal.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                    {deal.closeDate}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      className="rounded-md p-1 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                    >
                      <MoreVertical className="size-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deal Detail Drawer */}
      <AnimatePresence>
        {selectedDeal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
            onClick={() => setSelectedDeal(null)}
          >
            <motion.div
              initial={{ x: 340 }}
              animate={{ x: 0 }}
              exit={{ x: 340 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-[400px] border-l border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <SemanticBadge variant={MOMENTUM_BADGE[selectedDeal.momentum]}>
                    {selectedDeal.momentum} Momentum
                  </SemanticBadge>
                  <h3 className="mt-2 text-[20px] font-semibold text-[var(--text-primary)]">
                    {selectedDeal.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDeal(null)}
                  className="rounded-lg p-1.5 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[12px] bg-[var(--bg-primary)] p-3.5">
                  <div className="text-[11px] text-[var(--text-tertiary)]">Deal Value</div>
                  <div className="mt-1 text-[18px] font-semibold text-[#2475ed]">
                    ${selectedDeal.amount.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-[12px] bg-[var(--bg-primary)] p-3.5">
                  <div className="text-[11px] text-[var(--text-tertiary)]">Scorecard Avg</div>
                  <div className="mt-1 text-[18px] font-semibold text-[#46a983]">
                    {selectedDeal.scorecardAvg}%
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-[13px]">
                <div>
                  <span className="text-[var(--text-tertiary)]">Owner: </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {selectedDeal.owner}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-tertiary)]">Close Date: </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {selectedDeal.closeDate}
                  </span>
                </div>
                <div className="rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3.5">
                  <div className="text-[12px] font-semibold text-[var(--text-primary)]">
                    AI Next Recommended Step
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                    {selectedDeal.nextStep}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedDeal(null);
                  sendAiPrompt(`Draft a follow-up email for ${selectedDeal.name}`);
                }}
                className="btn-primary-gradient mt-6 flex h-[40px] w-full items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium"
              >
                <Sparkles className="size-4" />
                <span>Ask Fred to Draft Follow-Up</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
