"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Plus, Search, Settings } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

const CATEGORIES = [
  "All Integrations",
  "Storage",
  "Audio recording",
  "Applicant tracking system",
  "CRM",
] as const;

export function IntegrationsView() {
  const { integrations, toggleIntegration, pushToast } = useWorkspace();
  const [tab, setTab] = useState<"discover" | "connected">("discover");
  const [category, setCategory] = useState<string>("All Integrations");
  const [query, setQuery] = useState("");

  const filtered = integrations.filter((item) => {
    if (tab === "connected" && !item.connected) return false;
    if (category !== "All Integrations" && item.category !== category) return false;
    if (
      query.trim() &&
      !item.name.toLowerCase().includes(query.toLowerCase()) &&
      !item.description.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-5"
    >
      {/* Discover / Connected Switch */}
      <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
        <button
          type="button"
          onClick={() => setTab("discover")}
          className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
            tab === "discover"
              ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
              : "text-[var(--text-tertiary)]"
          }`}
        >
          Discover
        </button>
        <button
          type="button"
          onClick={() => setTab("connected")}
          className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
            tab === "connected"
              ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
              : "text-[var(--text-tertiary)]"
          }`}
        >
          Connected ({integrations.filter((i) => i.connected).length})
        </button>
      </div>

      {/* Category Filter Pills + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-[9px] border px-3.5 py-2 text-[12px] font-medium transition ${
                category === cat
                  ? "border-[#2475ed] bg-[#2475ed] text-white"
                  : "border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex h-[38px] w-full items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3 sm:w-[240px]">
          <Search className="size-4 text-[var(--text-tertiary)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* 3x3 Integration Cards (Figma 14325:114964) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#2475ed]/40"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div
              aria-hidden
              style={{ backgroundColor: `${item.accent}1a` }}
              className="pointer-events-none absolute -left-8 -top-8 size-[120px] rounded-full blur-2xl"
            />
            <div className="relative">
              <div
                style={{ borderColor: `${item.accent}44`, color: item.accent }}
                className="flex size-[44px] items-center justify-center rounded-[12px] border bg-[var(--bg-primary)] text-[15px] font-bold shadow-xs"
              >
                {item.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <h3 className="mt-4 text-[16px] font-semibold text-[var(--text-primary)]">
                {item.name}
              </h3>
              <p className="mt-1.5 min-h-[40px] text-[13px] leading-[18px] text-[var(--text-tertiary)]">
                {item.description}
              </p>
            </div>

            <div className="relative mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  pushToast(`${item.name} Sync Settings`, "Auto-sync rules up to date.")
                }
                className="flex h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
              >
                <Settings className="size-3.5 text-[var(--text-tertiary)]" />
                <span>Manage</span>
              </button>

              <button
                type="button"
                onClick={() => toggleIntegration(item.id)}
                className={`flex h-[38px] items-center justify-center gap-1.5 rounded-[10px] text-[13px] font-medium transition ${
                  item.connected
                    ? "border border-[var(--badge-red-border)] bg-[var(--badge-red-shade)] text-[var(--badge-red)] hover:opacity-85"
                    : "btn-primary-gradient"
                }`}
              >
                {!item.connected && <Plus className="size-3.5" />}
                <span>{item.connected ? "Disconnect" : "Connect"}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
