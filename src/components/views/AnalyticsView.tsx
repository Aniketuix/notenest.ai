"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  Download,
  Filter,
  Info,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { SemanticBadge, UserAvatar } from "@/components/ui/Badge";

const KPI_DATA = {
  "Last 7 days": [
    { label: "Total number of conversations", value: "231", delta: "+4,6%", up: true, color: "#2475ed" },
    { label: "Average conversations per teammate", value: "12.09%", delta: "-1,5%", up: false, color: "#c63435" },
    { label: "Total time spent in conversations", value: "1:16 hrs", delta: "+2,5%", up: true, color: "#ffb844" },
    { label: "Average time spent in conversations", value: "1:15 hrs", delta: "+2,4%", up: true, color: "#43a2ec" },
    { label: "Total number of questions asked", value: "64", delta: "-1,2%", up: false, color: "#f57c23" },
    { label: "Total number of filler words", value: "43", delta: "-1,8%", up: false, color: "#b651f5" },
    { label: "Total number of monologues", value: "0:13 mins", delta: "+2,1%", up: true, color: "#46a983" },
    { label: "Longest monologue", value: "0:50 mins", delta: "+3,2%", up: true, color: "#ff4ffc" },
  ],
  "Last 30 days": [
    { label: "Total number of conversations", value: "894", delta: "+11,2%", up: true, color: "#2475ed" },
    { label: "Average conversations per teammate", value: "18.40%", delta: "+2,1%", up: true, color: "#c63435" },
    { label: "Total time spent in conversations", value: "6:42 hrs", delta: "+8,4%", up: true, color: "#ffb844" },
    { label: "Average time spent in conversations", value: "1:22 hrs", delta: "+3,0%", up: true, color: "#43a2ec" },
    { label: "Total number of questions asked", value: "248", delta: "+4,9%", up: true, color: "#f57c23" },
    { label: "Total number of filler words", value: "142", delta: "-6,4%", up: false, color: "#b651f5" },
    { label: "Total number of monologues", value: "0:48 mins", delta: "+1,8%", up: true, color: "#46a983" },
    { label: "Longest monologue", value: "1:12 mins", delta: "-2,1%", up: false, color: "#ff4ffc" },
  ],
};

const TEAM_CONV = [
  { name: "David Miller", avatar: "/assets/avatars/meeting-1.png", pct: 74, count: 7 },
  { name: "Gal Gadot", avatar: "/assets/avatars/gal.png", pct: 52, count: 5 },
  { name: "Harry Kane", initials: "HK", pct: 24, count: 2 },
  { name: "Harry Brooks", avatar: "/assets/avatars/meeting-2.png", pct: 86, count: 9 },
];

const FEATURE_REQUESTS = [
  { keyword: "new feature", width: 82, conv: 64, mentions: 98, trend: "+18%", up: true },
  { keyword: "dark mode", width: 22, conv: 12, mentions: 34, trend: "-02%", up: false },
  { keyword: "mobile app", width: 68, conv: 43, mentions: 74, trend: "+12%", up: true },
  { keyword: "API access", width: 46, conv: 29, mentions: 53, trend: "+10%", up: true },
  { keyword: "integrations", width: 30, conv: 16, mentions: 30, trend: "-04%", up: false },
];

const VOICE_COMMANDS = [
  { cmd: "highlight that", width: 42, conv: 45, mentions: 72, intent: "Action", color: "green" as const },
  { cmd: "follow up", width: 58, conv: 32, mentions: 62, intent: "Task", color: "orange" as const },
  { cmd: "send report", width: 32, conv: 53, mentions: 28, intent: "Workflow", color: "purple" as const },
  { cmd: "assign this", width: 70, conv: 76, mentions: 58, intent: "Action", color: "green" as const },
  { cmd: "check status", width: 48, conv: 42, mentions: 76, intent: "Inquiry", color: "blue" as const },
];

export function AnalyticsView() {
  const { pushToast, sendAiPrompt } = useWorkspace();
  const [tab, setTab] = useState<"team" | "topics">("team");
  const [range, setRange] = useState<"Last 7 days" | "Last 30 days">("Last 7 days");
  const [teammateFilter, setTeammateFilter] = useState("All");

  const kpis = KPI_DATA[range];

  const handleExport = () => {
    const csv = [
      ["Metric", "Value", "Delta"],
      ...kpis.map((k) => [k.label, k.value, k.delta]),
    ]
      .map((r) => r.join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `notenest-analytics-${range.toLowerCase().replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Analytics Exported", `Downloaded CSV report for ${range}.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-5"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
          <button
            type="button"
            onClick={() => setTab("team")}
            className={`rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium transition ${
              tab === "team"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Team Insights
          </button>
          <button
            type="button"
            onClick={() => setTab("topics")}
            className={`rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium transition ${
              tab === "topics"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Topics Insights
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
          >
            <Download className="size-4 text-[var(--text-tertiary)]" />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setTeammateFilter((f) => (f === "All" ? "Design Team" : "All"))
            }
            className="inline-flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
          >
            <Filter className="size-4 text-[var(--text-tertiary)]" />
            <span>{teammateFilter === "All" ? "Filters" : teammateFilter}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setRange((r) =>
                r === "Last 7 days" ? "Last 30 days" : "Last 7 days"
              )
            }
            className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
          >
            <Calendar className="size-4 text-[var(--text-tertiary)]" />
            <span>{range}</span>
          </button>
        </div>
      </div>

      {tab === "team" ? (
        <>
          {/* 8 KPI Grid (Figma 14325:109962) */}
          <div
            className="grid gap-6 rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 sm:grid-cols-2 xl:grid-cols-4"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            {kpis.map((kpi) => (
              <div key={kpi.label} className="space-y-2.5 border-[var(--border-disabled)] sm:pr-4">
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: kpi.color }}
                    className="h-[18px] w-[4px] shrink-0 rounded-full"
                  />
                  <span className="truncate text-[13px] font-medium text-[var(--text-secondary)]">
                    {kpi.label}
                  </span>
                </div>
                <div className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {kpi.value}
                </div>
                <div className="flex items-center gap-2 text-[12px]">
                  <span
                    className={`inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 font-medium ${
                      kpi.up
                        ? "bg-[var(--badge-success-shade)] text-[var(--badge-success)]"
                        : "bg-[var(--badge-red-shade)] text-[var(--badge-red)]"
                    }`}
                  >
                    {kpi.up ? (
                      <TrendingUp className="size-3" />
                    ) : (
                      <TrendingDown className="size-3" />
                    )}
                    {kpi.delta}
                  </span>
                  <span className="text-[var(--text-tertiary)]">
                    vs previous time period
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Conversations + Longest Monologues */}
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Conversations Progress Bars */}
            <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 lg:col-span-7">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    Conversations
                  </h3>
                  <p className="text-[12px] text-[var(--text-tertiary)]">
                    Data is compared with previous time period
                  </p>
                </div>
                <Info className="size-4 text-[var(--text-tertiary)]" />
              </div>

              <div className="mt-4 flex items-center justify-between text-[12px] text-[var(--text-tertiary)]">
                <span>Teammates <strong className="text-[var(--text-primary)]">4</strong></span>
                <span>Avg. conversations <strong className="text-[var(--text-primary)]">4</strong></span>
                <span>Hours <strong className="text-[var(--text-primary)]">4</strong></span>
              </div>

              <div className="mt-4 space-y-3.5">
                {TEAM_CONV.map((row) => (
                  <div key={row.name} className="flex items-center gap-3">
                    <div className="flex w-[140px] shrink-0 items-center gap-2">
                      <UserAvatar
                        src={row.avatar}
                        name={row.name}
                        initials={row.initials}
                        size={26}
                      />
                      <span className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                        {row.name}
                      </span>
                    </div>
                    <div className="h-[22px] flex-1 overflow-hidden rounded-[6px] bg-[var(--primary-25)] dark:bg-[#1a1c2c]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.pct}%` }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-[6px] bg-gradient-to-r from-[#2475ed] to-[#5494f4]"
                      />
                    </div>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-secondary)] text-[11px] font-medium text-[var(--text-primary)]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Longest Monologues Stacked Gradient Chart */}
            <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 lg:col-span-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    Longest monologues
                  </h3>
                  <p className="text-[12px] text-[var(--text-tertiary)]">
                    Data is compared with previous time period
                  </p>
                </div>
                <Info className="size-4 text-[var(--text-tertiary)]" />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#2475ed]" /> David Miller
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#5bc0eb]" /> Gal Gadot
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#f57c23]" /> Harry Kane
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 items-end gap-4 pt-4">
                {[
                  { label: "0:18", h1: 22, h2: 18, h3: 10 },
                  { label: "0:20", h1: 28, h2: 24, h3: 14 },
                  { label: "1:23", h1: 48, h2: 34, h3: 24 },
                ].map((col) => (
                  <div key={col.label} className="flex flex-col items-center gap-1.5">
                    <div className="flex w-full flex-col gap-1">
                      <div
                        style={{ height: col.h3 }}
                        className="w-full rounded-[6px] bg-gradient-to-b from-[#f57c23] to-[#f7964f]"
                      />
                      <div
                        style={{ height: col.h2 }}
                        className="w-full rounded-[6px] bg-gradient-to-b from-[#72b9f1] to-[#43a2ec]"
                      />
                      <div
                        style={{ height: col.h1 }}
                        className="w-full rounded-[6px] bg-gradient-to-b from-[#5494f4] to-[#2475ed]"
                      />
                    </div>
                    <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
                      {col.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Sentiments + Talk-to-Listen + Average Filler Words */}
          <div className="grid gap-5 lg:grid-cols-3">
            {/* Segmented Sentiments Bar Chart */}
            <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    Sentiments in conversation
                  </h3>
                  <p className="text-[12px] text-[var(--text-tertiary)]">
                    Average talk to listen ratio
                  </p>
                </div>
                <Info className="size-4 text-[var(--text-tertiary)]" />
              </div>

              <div className="mt-6 grid h-[170px] grid-cols-5 items-end gap-2">
                {[
                  { label: "Positive", pct: 10, active: false },
                  { label: "Talks", pct: 20, active: false },
                  { label: "Neutral", pct: 40, active: true },
                  { label: "Negative", pct: 10, active: false },
                  { label: "Listen", pct: 20, active: false },
                ].map((bar, idx) => (
                  <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1.5">
                    <motion.div
                      initial={{ height: "12%", opacity: 0.4 }}
                      animate={{ height: `${bar.pct * 2.4 + 24}%`, opacity: 1 }}
                      transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex w-full flex-col justify-between rounded-[8px] p-1.5 text-center ${
                        bar.active
                          ? "bg-gradient-to-b from-[#5494f4] to-[#2475ed] text-white"
                          : "bg-[var(--bg-secondary-hover)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="text-[11px] font-semibold">{bar.pct}%</span>
                      <span className="text-[10px] opacity-80">{bar.label}</span>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Talk to Listen Ratio Dual Line Chart */}
            <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    Talk to listen ratio
                  </h3>
                  <p className="text-[12px] text-[var(--text-tertiary)]">
                    Data in time period
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="text-[#2475ed]">— Talk</span>
                  <span className="text-[#b651f5]">-- Listen</span>
                </div>
              </div>

              <svg viewBox="0 0 320 150" className="mt-4 h-[155px] w-full overflow-visible">
                <defs>
                  <linearGradient id="talkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2475ed" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2475ed" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,120 L55,95 L110,108 L175,68 L235,76 L295,28 L320,24 L320,145 L0,145 Z"
                  fill="url(#talkFill)"
                />
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  d="M0,120 L55,95 L110,108 L175,68 L235,76 L295,28 L320,24"
                  fill="none"
                  stroke="#2475ed"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  d="M0,132 L55,126 L110,114 L175,92 L235,96 L295,62 L320,54"
                  fill="none"
                  stroke="#b651f5"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Average Filler Words Dot Matrix */}
            <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                    Average filler words
                  </h3>
                  <p className="text-[12px] text-[var(--text-tertiary)]">
                    Data is compared with previous time period
                  </p>
                </div>
                <Info className="size-4 text-[var(--text-tertiary)]" />
              </div>

              <div className="mt-5 flex items-end gap-2">
                <div className="flex flex-col justify-between gap-2 text-[10px] text-[var(--text-tertiary)]">
                  {[10, 8, 6, 4, 2, 0].map((n) => (
                    <span key={n}>{String(n).padStart(2, "0")}</span>
                  ))}
                </div>
                <div className="grid flex-1 grid-cols-10 gap-1.5">
                  {[3, 4, 2, 3, 2, 8, 7, 3, 4, 2].map((colHeight, colIdx) => (
                    <div key={colIdx} className="flex flex-col-reverse gap-1">
                      {Array.from({ length: 8 }).map((_, rowIdx) => {
                        const active = rowIdx < colHeight;
                        const highlight = colIdx === 5 || colIdx === 6;
                        return (
                          <span
                            key={rowIdx}
                            className={`h-[12px] w-full rounded-[3px] ${
                              active
                                ? highlight
                                  ? "bg-[#2475ed]"
                                  : "bg-[var(--border-primary)] dark:bg-[#27283a]"
                                : "bg-transparent"
                            }`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-[var(--text-tertiary)]">
                <span>Teammates</span>
                <span>Avg. filler words</span>
              </div>
            </div>
          </div>

          {/* Sentiments Table */}
          <div className="overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
              Sentiments in conversations
            </h3>
            <p className="text-[12px] text-[var(--text-tertiary)]">Data in the time period</p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-[13px]">
                <thead className="border-b border-[var(--border-disabled)] text-[12px] text-[var(--text-tertiary)]">
                  <tr>
                    <th className="py-2.5 font-medium">Teammates</th>
                    <th className="py-2.5 font-medium">Positive</th>
                    <th className="py-2.5 font-medium">Neutral</th>
                    <th className="py-2.5 font-medium">Negative</th>
                    <th className="py-2.5 text-right font-medium">Total Conversations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-disabled)]">
                  {[
                    { name: "David Miller", avatar: "/assets/avatars/meeting-1.png", pos: "27%", neu: "65%", neg: "8%", total: 600, totalColor: "#2475ed" },
                    { name: "Natalie Portman", avatar: "/assets/avatars/emma.png", pos: "26%", neu: "68%", neg: "6%", total: 550, totalColor: "#c63435" },
                    { name: "Emma Watson", initials: "E", pos: "27%", neu: "61%", neg: "12%", total: 400, totalColor: "#ffb844" },
                    { name: "Ariana Grande", avatar: "/assets/avatars/ariana.png", pos: "34%", neu: "55%", neg: "11%", total: 600, totalColor: "#46a983" },
                  ].map((r) => (
                    <tr key={r.name} className="hover:bg-[var(--bg-primary-hover)]">
                      <td className="py-3">
                        <div className="flex items-center gap-2.5">
                          <UserAvatar
                            src={r.avatar}
                            name={r.name}
                            initials={r.initials}
                            size={28}
                          />
                          <span className="font-medium text-[var(--text-primary)]">{r.name}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <SemanticBadge variant="green" bordered={false}>{r.pos}</SemanticBadge>
                      </td>
                      <td className="py-3">
                        <SemanticBadge variant="blue" bordered={false}>{r.neu}</SemanticBadge>
                      </td>
                      <td className="py-3">
                        <SemanticBadge variant="pink" bordered={false}>{r.neg}</SemanticBadge>
                      </td>
                      <td className="py-3 text-right font-semibold" style={{ color: r.totalColor }}>
                        {r.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Topics Insights Tab (Figma 14325:114486) */
        <div className="space-y-5">
          <p className="text-[14px] text-[var(--text-secondary)]">
            For all conversations, check <strong>#Topics</strong> you created:
          </p>

          {/* Feature Requests Table */}
          <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                Feature Requests
              </h3>
              <Info className="size-4 text-[var(--text-tertiary)]" />
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead className="bg-[var(--bg-primary)] text-[12px] text-[var(--text-tertiary)]">
                  <tr>
                    <th className="rounded-l-[8px] px-4 py-3 font-medium">Keywords</th>
                    <th className="px-4 py-3 font-medium">Mentions Distribution</th>
                    <th className="px-4 py-3 text-center font-medium">Conversations</th>
                    <th className="px-4 py-3 text-center font-medium">Mentions</th>
                    <th className="rounded-r-[8px] px-4 py-3 text-center font-medium">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-disabled)]">
                  {FEATURE_REQUESTS.map((row) => (
                    <tr
                      key={row.keyword}
                      onClick={() =>
                        sendAiPrompt(`Show conversations mentioning "${row.keyword}"`)
                      }
                      className="cursor-pointer hover:bg-[var(--bg-primary-hover)]"
                    >
                      <td className="px-4 py-3.5 font-medium text-[#2475ed] underline underline-offset-2">
                        {row.keyword}
                      </td>
                      <td className="w-[260px] px-4 py-3.5">
                        <div className="h-[10px] w-full rounded-full bg-[var(--bg-secondary-hover)]">
                          <div
                            style={{ width: `${row.width}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-[#2475ed] to-[#5494f4]"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant="pink">{row.conv}</SemanticBadge>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant="green" bordered={false}>{row.mentions}</SemanticBadge>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant={row.up ? "green" : "red"} bordered={false}>
                          {row.trend}
                        </SemanticBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Voice Commands Table */}
          <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                Voice commands
              </h3>
              <Info className="size-4 text-[var(--text-tertiary)]" />
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead className="bg-[var(--bg-primary)] text-[12px] text-[var(--text-tertiary)]">
                  <tr>
                    <th className="rounded-l-[8px] px-4 py-3 font-medium">Command</th>
                    <th className="px-4 py-3 font-medium">Usage Distribution</th>
                    <th className="px-4 py-3 text-center font-medium">Conversations</th>
                    <th className="px-4 py-3 text-center font-medium">Mentions</th>
                    <th className="rounded-r-[8px] px-4 py-3 text-center font-medium">Intent Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-disabled)]">
                  {VOICE_COMMANDS.map((row) => (
                    <tr key={row.cmd} className="hover:bg-[var(--bg-primary-hover)]">
                      <td className="px-4 py-3.5 font-medium text-[#2475ed] underline underline-offset-2">
                        {row.cmd}
                      </td>
                      <td className="w-[260px] px-4 py-3.5">
                        <div className="h-[10px] w-full rounded-full bg-[var(--bg-secondary-hover)]">
                          <div
                            style={{ width: `${row.width}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-[#2475ed] to-[#5494f4]"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant="blue">{row.conv}</SemanticBadge>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant="yellow" bordered={false}>{row.mentions}</SemanticBadge>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <SemanticBadge variant={row.color} bordered={false}>
                          {row.intent}
                        </SemanticBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
