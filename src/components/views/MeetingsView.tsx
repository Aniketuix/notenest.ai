"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Filter,
  Link2,
  MoreVertical,
  Search,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { SemanticBadge, UserAvatar } from "@/components/ui/Badge";

export function MeetingsView() {
  const {
    meetings,
    openMeetingDetail,
    sendAiPrompt,
    startLiveRecording,
    pushToast,
  } = useWorkspace();

  const [tab, setTab] = useState<"all" | "mine" | "shared">("all");
  const [query, setQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState<string>("All");
  const [filterOpen, setFilterOpen] = useState(false);

  const teams = ["All", ...Array.from(new Set(meetings.map((m) => m.team)))];

  const filtered = meetings.filter((m) => {
    if (tab === "mine" && !m.isMine) return false;
    if (tab === "shared" && !m.sharedWithMe) return false;
    if (teamFilter !== "All" && m.team !== teamFilter) return false;
    if (
      query.trim() &&
      !m.title.toLowerCase().includes(query.toLowerCase()) &&
      !m.owner.toLowerCase().includes(query.toLowerCase()) &&
      !m.team.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, m) => {
    acc[m.dateGroup] = acc[m.dateGroup] || [];
    acc[m.dateGroup].push(m);
    return acc;
  }, {});

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1400px] space-y-[20px]"
    >
      {/* Top Bar: Tabs + Search + Filter (Figma 14325:108046) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
          {[
            { id: "all" as const, label: "All Meetings" },
            { id: "mine" as const, label: "My Meetings" },
            { id: "shared" as const, label: "Shared with me" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`relative rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium transition ${
                tab === item.id
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="meetings-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[7px] bg-[var(--bg-primary)] shadow-2xs"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-[8px]">
          <div className="flex h-[40px] w-[224px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
            <Search className="size-4 text-[var(--text-tertiary)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search meetings..."
              className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((o) => !o)}
              className="flex h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
            >
              <Filter className="size-4 text-[var(--text-tertiary)]" />
              <span>{teamFilter === "All" ? "Filter" : teamFilter}</span>
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-[46px] z-30 w-[180px] rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-1.5 shadow-xl">
                {teams.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTeamFilter(t);
                      setFilterOpen(false);
                    }}
                    className={`block w-full rounded-[8px] px-3 py-1.5 text-left text-[12px] ${
                      teamFilter === t
                        ? "bg-[var(--primary-25)] font-medium text-[#2475ed] dark:bg-[#101f3c]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary-hover)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              startLiveRecording("Uploaded / Live Session", "https://meet.google.com/ibb-vwcf-nep")
            }
            className="btn-primary-gradient flex h-[40px] items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium"
          >
            <Upload className="size-4" />
            <span>Capture New</span>
          </button>
        </div>
      </div>

      {/* Grouped Table (Figma 14325:108055) */}
      <div
        className="overflow-hidden rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)]"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        {Object.keys(grouped).length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[15px] font-medium text-[var(--text-primary)]">
              No meetings match your filters
            </p>
            <p className="mt-1 text-[13px] text-[var(--text-tertiary)]">
              Try clearing search or starting a new recording.
            </p>
          </div>
        ) : (
          Object.entries(grouped).map(([dateLabel, rows]) => (
            <div key={dateLabel}>
              <div className="border-b border-[var(--border-disabled)] bg-[var(--bg-primary)] px-[16px] py-[10px] text-[14px] font-medium text-[var(--text-primary)]">
                {dateLabel}
              </div>
              <div className="divide-y divide-[var(--border-disabled)]">
                {rows.map((meeting, idx) => (
                  <motion.div
                    key={meeting.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ x: 2 }}
                    onClick={() => openMeetingDetail(meeting.id)}
                    className="flex cursor-pointer flex-wrap items-center justify-between gap-3 px-[16px] py-[14px] transition-colors hover:bg-[var(--bg-primary-hover)] sm:flex-nowrap"
                  >
                    <div className="flex min-w-[220px] flex-[1.5] items-center gap-[10px]">
                      <UserAvatar
                        src={meeting.thumbnail}
                        name={meeting.title}
                        size={36}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                          {meeting.title}
                        </div>
                        <div className="truncate text-[12px] text-[var(--text-tertiary)]">
                          {meeting.timeRange}
                        </div>
                      </div>
                    </div>

                    <div className="hidden min-w-[160px] flex-1 items-center gap-2 md:flex">
                      <UserAvatar
                        src={meeting.ownerAvatar}
                        name={meeting.owner}
                        initials={meeting.ownerInitials}
                        size={30}
                      />
                      <span className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                        {meeting.owner}
                      </span>
                    </div>

                    <div className="hidden w-[130px] truncate text-[14px] text-[var(--text-secondary)] sm:block">
                      {meeting.team}
                    </div>

                    <div className="w-[80px]">
                      <SemanticBadge variant={meeting.badgeColor}>
                        <Users className="size-3.5" />
                        <span>{String(meeting.participantsCount).padStart(2, "0")}</span>
                      </SemanticBadge>
                    </div>

                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(window.location.href);
                          pushToast("Link Copied", meeting.title);
                        }}
                        className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)] hover:text-[var(--text-primary)]"
                        title="Copy Link"
                      >
                        <Link2 className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          sendAiPrompt(`What were the key outcomes from ${meeting.title}?`)
                        }
                        className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)] hover:text-[#2475ed]"
                        title="Ask Fred AI"
                      >
                        <Sparkles className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openMeetingDetail(meeting.id)}
                        className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)]"
                        title="Open Meeting"
                      >
                        <MoreVertical className="size-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
