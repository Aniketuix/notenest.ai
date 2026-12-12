"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Link2,
  MoreVertical,
  Plus,
  Radio,
  Sparkles,
  StopCircle,
  Users,
  X,
  ArrowUpRight,
  CheckSquare,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { AnimatedCounter, SemanticBadge, ToggleSwitch, UserAvatar } from "@/components/ui/Badge";

const EASE_FIGMA: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function OverviewView() {
  const {
    theme,
    user,
    meetings,
    upcomingMeetings,
    toggleUpcomingAutoRecord,
    updateUpcomingField,
    addUpcomingMeeting,
    meetingLanguage,
    setMeetingLanguage,
    openMeetingDetail,
    startLiveRecording,
    setActiveNav,
    setAiPopoverOpen,
    sendAiPrompt,
    pushToast,
  } = useWorkspace();

  const [assistantDetail, setAssistantDetail] = useState<
    null | "digest" | "prep" | "topics"
  >(null);
  const [newMeetingOpen, setNewMeetingOpen] = useState(false);
  const [newMeetingTitle, setNewMeetingTitle] = useState("");
  const [newMeetingTime, setNewMeetingTime] = useState("04:00 PM - 04:45 PM");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [showExplore, setShowExplore] = useState(false);

  const groupedUpcoming = upcomingMeetings.reduce<Record<string, typeof upcomingMeetings>>(
    (acc, item) => {
      acc[item.dateGroup] = acc[item.dateGroup] || [];
      acc[item.dateGroup].push(item);
      return acc;
    },
    {}
  );

  return (
    <div className="mx-auto flex w-full max-w-[1610px] flex-col gap-[20px] xl:flex-row">
      {/* Middle Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-[20px]">
        {/* Hero Banner (Figma 14325:107918 Light & 14354:79376 Dark) */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE_FIGMA }}
          className="relative flex min-h-[176px] w-full flex-col justify-between overflow-hidden rounded-[20px] p-[24px] text-white shadow-sm"
          style={
            theme === "dark"
              ? {
                  backgroundImage: "url('/assets/banner-dark.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {
                  background:
                    "linear-gradient(115deg, #104ab4 0%, #2475ed 58%, #5494f4 100%)",
                }
          }
        >
          {/* Light Mode Grid & Layered Glass Geometry matching Figma 14325:107918 */}
          {theme === "light" && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-10 right-8 flex gap-3 opacity-35"
              >
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-12, -10, -12] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[110px] w-[110px] rounded-[20px] border border-white/40 bg-gradient-to-br from-white/30 to-transparent backdrop-blur-xs"
                />
                <motion.div
                  animate={{ y: [0, -9, 0], rotate: [-12, -14, -12] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  className="-mt-6 h-[130px] w-[130px] rounded-[22px] border border-white/50 bg-gradient-to-br from-white/35 to-transparent backdrop-blur-xs"
                />
                <motion.div
                  animate={{ y: [0, -7, 0], rotate: [-12, -9, -12] }}
                  transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="-mt-12 h-[150px] w-[150px] rounded-[24px] border border-white/40 bg-gradient-to-br from-white/25 to-transparent backdrop-blur-xs"
                />
              </div>
            </>
          )}

          <div className="relative z-10 max-w-[520px] space-y-[8px]">
            <h1 className="flex flex-wrap gap-x-1.5 text-[24px] font-semibold leading-[32px] tracking-[-0.02em] text-white">
              {["Welcome", "Aboard,", `${user.name}!`].map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.1 + idx * 0.078,
                    ease: EASE_FIGMA,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_FIGMA }}
              className="text-[15px] font-normal leading-[22px] tracking-[-0.02em] text-white/90 sm:text-[16px]"
            >
              {user.workspaceName} is now ready to automate your meetings and streamline your workflows.
            </motion.p>
          </div>

          <div className="relative z-10 mt-4 flex flex-wrap items-center gap-[8px]">
            <button
              type="button"
              onClick={() =>
                startLiveRecording("Meeting with Stakeholder", "https://meet.google.com/ibb-vwcf-nep")
              }
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-[8px] py-[4px] text-[12px] font-medium transition hover:scale-[1.02] ${
                theme === "dark"
                  ? "border-[#27283a] bg-[#24253c] text-white"
                  : "border-white/20 bg-[#185ac4]/65 text-[#eff6ff] backdrop-blur-xs"
              }`}
            >
              <span className="size-1.5 animate-pulse rounded-full bg-[#80b4ff]" />
              <span>Live</span>
            </button>

            <button
              type="button"
              onClick={() => openMeetingDetail(meetings[0].id)}
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-[8px] py-[4px] text-[12px] font-medium transition hover:scale-[1.02] ${
                theme === "dark"
                  ? "border-[#27283a] bg-[#24253c] text-white"
                  : "border-white/20 bg-[#185ac4]/65 text-[#eff6ff] backdrop-blur-xs"
              }`}
            >
              <span className="size-1.5 rounded-full bg-[#46a983]" />
              <span>Live Notes</span>
            </button>

            <button
              type="button"
              onClick={() => setAiPopoverOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-[8px] py-[4px] text-[12px] font-medium transition hover:scale-[1.02] ${
                theme === "dark"
                  ? "border-[#27283a] bg-[#24253c] text-[#80b4ff]"
                  : "border-white/25 bg-white/15 text-white backdrop-blur-xs"
              }`}
            >
              <Sparkles className="size-3" />
              <span>Ask Fred AI</span>
            </button>

            <button
              type="button"
              onClick={() =>
                startLiveRecording("Quick Live Capture", "https://meet.google.com/ibb-vwcf-nep")
              }
              title="Start instant recording"
              className={`inline-flex size-[26px] items-center justify-center rounded-[6px] border transition hover:scale-105 ${
                theme === "dark"
                  ? "border-[#27283a] bg-[#24253c] text-white"
                  : "border-white/20 bg-[#185ac4]/65 text-white"
              }`}
            >
              <StopCircle className="size-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Explore Notetaker KPI Strip (Figma 14325:107292 + Motion Counter 30182:26951) */}
        {showExplore && (
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.06, ease: EASE_FIGMA }}
            className="space-y-[12px]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-[var(--text-primary)]">
                Explore Notetaker
              </h2>
              <button
                type="button"
                onClick={() => setShowExplore(false)}
                className="rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3 py-1 text-[13px] font-medium text-[#2475ed] shadow-2xs hover:bg-[var(--bg-secondary-hover)]"
              >
                Hide strip
              </button>
            </div>

            <div className="grid gap-[16px] sm:grid-cols-3">
              {/* Total Tasks */}
              <button
                type="button"
                onClick={() => openMeetingDetail(meetings[0].id)}
                className="group flex flex-col justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[14px] text-left transition hover:border-[#2475ed]/40"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-[26px] items-center justify-center rounded-[7px] bg-[#ef6b6c] text-white shadow-xs">
                      <CheckSquare className="size-3.5" />
                    </span>
                    <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                      Total Tasks
                    </span>
                  </div>
                  <ArrowUpRight className="size-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    <AnimatedCounter value={435} />
                  </span>
                  <span className="text-[12px] font-medium text-[#46a983]">Last 7days</span>
                </div>
              </button>

              {/* AI Apps */}
              <button
                type="button"
                onClick={() => setActiveNav("voice-agents")}
                className="group flex flex-col justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[14px] text-left transition hover:border-[#2475ed]/40"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-[26px] items-center justify-center rounded-[7px] bg-[#ffb844] text-white shadow-xs">
                      <Sparkles className="size-3.5" />
                    </span>
                    <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                      AI Apps
                    </span>
                  </div>
                  <ArrowUpRight className="size-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    <AnimatedCounter value={12} />
                  </span>
                  <span className="text-[12px] font-medium text-[#f57c23]">New app available</span>
                </div>
              </button>

              {/* Contacts */}
              <button
                type="button"
                onClick={() => setActiveNav("deals")}
                className="group flex flex-col justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[14px] text-left transition hover:border-[#2475ed]/40"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-[26px] items-center justify-center rounded-[7px] bg-[#5bc0eb] text-white shadow-xs">
                      <Users className="size-3.5" />
                    </span>
                    <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                      Contacts
                    </span>
                  </div>
                  <ArrowUpRight className="size-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    <AnimatedCounter value={100} />
                  </span>
                  <span className="text-[12px] font-medium text-[#46a983]">Last week</span>
                </div>
              </button>
            </div>
          </motion.section>
        )}

        {/* Personal Assistant Section (Figma 14325:107928) */}
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.12, ease: EASE_FIGMA }}
          className="space-y-[14px]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-[var(--text-primary)]">
              Personal Assistant
            </h2>
            <div className="flex items-center gap-3">
              {!showExplore && (
                <button
                  type="button"
                  onClick={() => setShowExplore(true)}
                  className="text-[13px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                >
                  Show metrics
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveNav("settings")}
                className="text-[14px] font-medium text-[var(--button-primary)] underline underline-offset-4 hover:opacity-80"
              >
                Manage
              </button>
            </div>
          </div>

          <div className="grid gap-[16px] md:grid-cols-3">
            {/* Daily Digest */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.99 }}
              onClick={() =>
                setAssistantDetail(assistantDetail === "digest" ? null : "digest")
              }
              className="cursor-pointer rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[16px] transition-colors hover:border-[#2475ed]/50"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex size-[46px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#5494f4] to-[#2475ed] text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                <Radio className="size-5" />
              </div>
              <div className="mt-[12px]">
                <h3 className="text-[16px] font-semibold leading-[22px] text-[var(--text-primary)]">
                  Daily Digest
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-[16px] text-[var(--text-tertiary)]">
                  Stay updated with a personalized summary of your daily activities, meetings, and key highlights.
                </p>
              </div>
              <div className="my-[14px] border-t border-dashed border-[var(--border-secondary)]" />
              <div className="flex items-center gap-[8px]">
                <SemanticBadge variant="green" bordered={false}>
                  <Check className="size-3" /> Active
                </SemanticBadge>
                <SemanticBadge variant="gray" bordered={false} className="flex-1 justify-center truncate">
                  {meetings.length} meetings ready
                </SemanticBadge>
              </div>
            </motion.div>

            {/* Meeting Prep */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.99 }}
              onClick={() =>
                setAssistantDetail(assistantDetail === "prep" ? null : "prep")
              }
              className="cursor-pointer rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[16px] transition-colors hover:border-[#2475ed]/50"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex size-[46px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#72b9f1] to-[#43a2ec] text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                <Calendar className="size-5" />
              </div>
              <div className="mt-[12px]">
                <h3 className="text-[16px] font-semibold leading-[22px] text-[var(--text-primary)]">
                  Meeting Prep
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-[16px] text-[var(--text-tertiary)]">
                  Automatically prepare for upcoming meetings with insights, agendas, and participant context.
                </p>
              </div>
              <div className="my-[14px] border-t border-dashed border-[var(--border-secondary)]" />
              <div className="flex items-center gap-[8px]">
                <SemanticBadge variant="yellow" bordered={false}>
                  <span className="size-1.5 rounded-full bg-[#ffb844]" /> Ready
                </SemanticBadge>
                <SemanticBadge variant="gray" bordered={false} className="flex-1 justify-center truncate">
                  {upcomingMeetings.length} upcoming
                </SemanticBadge>
              </div>
            </motion.div>

            {/* Popular Topics */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.99 }}
              onClick={() =>
                setAssistantDetail(assistantDetail === "topics" ? null : "topics")
              }
              className="cursor-pointer rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[16px] transition-colors hover:border-[#2475ed]/50"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex size-[46px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#c87cf8] to-[#b651f5] text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                <Users className="size-5" />
              </div>
              <div className="mt-[12px]">
                <h3 className="text-[16px] font-semibold leading-[22px] text-[var(--text-primary)]">
                  Popular Topics
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-[16px] text-[var(--text-tertiary)]">
                  Discover trending topics and recurring discussion themes across your conversations.
                </p>
              </div>
              <div className="my-[14px] border-t border-dashed border-[var(--border-secondary)]" />
              <div className="flex items-center gap-[8px]">
                <SemanticBadge variant="red" bordered={false}>
                  <span className="size-1.5 rounded-full bg-[#c63435]" /> Tracking Enabled
                </SemanticBadge>
                <SemanticBadge variant="gray" bordered={false} className="flex-1 justify-center truncate">
                  5 #Topics active
                </SemanticBadge>
              </div>
            </motion.div>
          </div>

          {/* Interactive Assistant Drilldown Panel */}
          <AnimatePresence>
            {assistantDetail && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.99 }}
                transition={{ duration: 0.22, ease: EASE_FIGMA }}
                className="flex items-start justify-between gap-4 rounded-[14px] border border-[#2475ed]/30 bg-[var(--primary-25)] p-4 dark:bg-[#101f3c]/60"
              >
              <div className="space-y-1 text-[13px]">
                <div className="font-semibold text-[var(--text-primary)]">
                  {assistantDetail === "digest" && "Today's AI Daily Digest"}
                  {assistantDetail === "prep" && "Next Up: Meeting with Stakeholder (01:00 PM)"}
                  {assistantDetail === "topics" && "Trending #Topics This Week"}
                </div>
                <p className="text-[var(--text-secondary)]">
                  {assistantDetail === "digest" &&
                    `${meetings.length} recent calls summarized. Key highlight: auto-join conversion rose +4.6% and Banner Labs moved to 92% scorecard avg.`}
                  {assistantDetail === "prep" &&
                    "Agenda ready: 1) Q2 retention benchmarks, 2) Voice Agents rollout, 3) Enterprise SOC2 timeline."}
                  {assistantDetail === "topics" &&
                    "#new-feature (98 mentions), #mobile-app (74 mentions), #api-access (53 mentions)."}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (assistantDetail === "topics") setActiveNav("analytics");
                    else if (assistantDetail === "prep")
                      startLiveRecording("Meeting with Stakeholder", "https://meet.google.com/ibb-vwcf-nep");
                    else sendAiPrompt("Generate key highlights from last week's meetings");
                  }}
                  className="rounded-[8px] bg-[#2475ed] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#185ac4]"
                >
                  {assistantDetail === "topics"
                    ? "View Topics"
                    : assistantDetail === "prep"
                    ? "Join & Record"
                    : "Ask Fred"}
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantDetail(null)}
                  className="rounded p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                >
                  <X className="size-4" />
                </button>
              </div>
            </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Recent Meetings Table (Figma 14325:107978) */}
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.18, ease: EASE_FIGMA }}
          className="relative overflow-hidden rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)]"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <div className="flex items-center justify-between p-[16px]">
            <h2 className="text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-[var(--text-primary)]">
              Recent Meetings
            </h2>
            <button
              type="button"
              onClick={() => setActiveNav("meetings")}
              className="rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-[12px] py-[6px] text-[14px] font-medium text-[var(--button-primary)] shadow-2xs transition hover:bg-[var(--bg-secondary-hover)]"
            >
              See more
            </button>
          </div>

          <div className="divide-y divide-[var(--border-disabled)]">
            {meetings.slice(0, 5).map((meeting, idx) => (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + idx * 0.045, ease: EASE_FIGMA }}
                onClick={() => openMeetingDetail(meeting.id)}
                className="flex cursor-pointer flex-wrap items-center justify-between gap-3 px-[16px] py-[13px] transition-colors hover:bg-[var(--bg-primary-hover)] sm:flex-nowrap"
              >
                {/* Title & Date */}
                <div className="flex min-w-[200px] flex-[1.5] items-center gap-[10px]">
                  <UserAvatar
                    src={meeting.thumbnail}
                    name={meeting.title}
                    size={34}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium leading-[20px] text-[var(--text-primary)]">
                      {meeting.title}
                    </div>
                    <div className="truncate text-[12px] leading-[16px] text-[var(--text-tertiary)]">
                      {meeting.timeRange}
                    </div>
                  </div>
                </div>

                {/* Owner */}
                <div className="hidden min-w-[140px] flex-1 items-center gap-[8px] md:flex">
                  <UserAvatar
                    src={meeting.ownerAvatar}
                    name={meeting.owner}
                    initials={meeting.ownerInitials}
                    size={30}
                    bgColor={
                      meeting.ownerInitials === "S" ? "#d9c2a3" : "#72b9f1"
                    }
                  />
                  <span className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                    {meeting.owner}
                  </span>
                </div>

                {/* Team */}
                <div className="hidden w-[110px] truncate text-[14px] font-medium text-[var(--text-secondary)] sm:block">
                  {meeting.team}
                </div>

                {/* Participants Badge */}
                <div className="w-[68px]">
                  <SemanticBadge variant={meeting.badgeColor}>
                    <Users className="size-3.5" />
                    <span>{String(meeting.participantsCount).padStart(2, "0")}</span>
                  </SemanticBadge>
                </div>

                {/* Row Actions */}
                <div
                  className="flex items-center gap-[6px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `${window.location.origin}/?meeting=${meeting.id}`
                      );
                      pushToast("Meeting Link Copied", meeting.title);
                    }}
                    title="Copy meeting link"
                    className="flex size-[30px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)] transition hover:border-[#2475ed]/50 hover:text-[var(--text-primary)]"
                  >
                    <Link2 className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      sendAiPrompt(`Summarize "${meeting.title}" and list action items`)
                    }
                    title="Ask Fred AI about this meeting"
                    className="flex size-[30px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)] transition hover:border-[#2475ed]/50 hover:text-[#2475ed]"
                  >
                    <Sparkles className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openMeetingDetail(meeting.id)}
                    title="Open meeting details"
                    className="flex size-[30px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--icon-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    <MoreVertical className="size-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Right Panel: All Meetings (Figma 14325:107825, 355px) */}
      <motion.aside
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.1, ease: EASE_FIGMA }}
        className="w-full shrink-0 rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[16px] xl:w-[355px]"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-[var(--text-primary)]">
            All Meetings
          </h2>
          <button
            type="button"
            onClick={() => setNewMeetingOpen((o) => !o)}
            className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--icon-primary)] shadow-2xs transition hover:bg-[var(--bg-secondary-hover)]"
            aria-label="Schedule new meeting"
          >
            <Plus className="size-4" />
          </button>
        </div>

        {/* Quick Schedule Form */}
        {newMeetingOpen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addUpcomingMeeting(newMeetingTitle, newMeetingTime);
              setNewMeetingTitle("");
              setNewMeetingOpen(false);
            }}
            className="mt-3 space-y-2 rounded-[12px] border border-[#2475ed]/30 bg-[var(--bg-primary)] p-3"
          >
            <input
              type="text"
              required
              value={newMeetingTitle}
              onChange={(e) => setNewMeetingTitle(e.target.value)}
              placeholder="Meeting title..."
              className="h-[34px] w-full rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2.5 text-[12px] text-[var(--text-primary)] focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newMeetingTime}
                onChange={(e) => setNewMeetingTime(e.target.value)}
                className="h-[34px] flex-1 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2.5 text-[12px] text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-[8px] bg-[#2475ed] px-3 text-[12px] font-medium text-white"
              >
                Add
              </button>
            </div>
          </form>
        )}

        {/* Settings Cards */}
        <div className="mt-[16px] space-y-[12px]">
          <button
            type="button"
            onClick={() => setActiveNav("settings")}
            className="relative flex w-full items-center justify-between overflow-hidden rounded-[16px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] px-[16px] py-[16px] text-left transition hover:border-[#2475ed]/40"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-8 left-16 size-[70px] rounded-full bg-[#f57c23]/10 blur-xl"
            />
            <div className="relative flex items-center gap-[10px]">
              <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] border border-[#5a6073]/50 bg-[#202737] text-white">
                <Calendar className="size-5" />
              </div>
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Calendar Meeting Settings
                </div>
                <div className="text-[12px] text-[var(--text-tertiary)]">
                  Chose auto-join and share settings
                </div>
              </div>
            </div>
            <ChevronRight className="size-4 shrink-0 text-[#2475ed]" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen((o) => !o)}
              className="relative flex w-full items-center justify-between overflow-hidden rounded-[16px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] px-[16px] py-[16px] text-left transition hover:border-[#2475ed]/40"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-8 right-12 size-[75px] rounded-full bg-[#b651f5]/10 blur-xl"
              />
              <div className="relative flex items-center gap-[10px]">
                <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#72b9f1] to-[#43a2ec] text-white">
                  <Globe className="size-5" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    Meeting language
                  </div>
                  <div className="flex items-center gap-1 text-[12px] text-[var(--text-tertiary)]">
                    <span>{meetingLanguage}</span>
                    <ChevronDown className="size-3.5" />
                  </div>
                </div>
              </div>
            </button>

            {langDropdownOpen && (
              <div className="absolute left-0 top-[76px] z-30 w-full rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-1.5 shadow-xl">
                {[
                  "English (Global)",
                  "Spanish (ES)",
                  "French (FR)",
                  "German (DE)",
                  "Japanese (JP)",
                ].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setMeetingLanguage(lang);
                      setLangDropdownOpen(false);
                      pushToast("Language Updated", `Transcription set to ${lang}.`);
                    }}
                    className={`flex w-full items-center justify-between rounded-[8px] px-3 py-1.5 text-[12px] ${
                      meetingLanguage === lang
                        ? "bg-[var(--primary-25)] font-medium text-[#2475ed] dark:bg-[#101f3c]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary-hover)]"
                    }`}
                  >
                    <span>{lang}</span>
                    {meetingLanguage === lang && <Check className="size-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Date-grouped Upcoming Meetings */}
        <div className="mt-[16px] space-y-[16px]">
          {Object.entries(groupedUpcoming).map(([dateLabel, items]) => (
            <div key={dateLabel} className="space-y-[12px]">
              <div className="flex items-center gap-2">
                <span className="h-px flex-1 bg-[var(--border-secondary)]" />
                <span className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  {dateLabel}
                </span>
                <span className="h-px flex-1 bg-[var(--border-secondary)]" />
              </div>

              <div className="space-y-[12px]">
                {items.map((item) => {
                  const glowBg =
                    item.accentGlow === "purple"
                      ? "bg-[#b651f5]/15"
                      : item.accentGlow === "orange"
                      ? "bg-[#f57c23]/15"
                      : "bg-[#2475ed]/15";
                  return (
                    <div
                      key={item.id}
                      className="relative overflow-hidden rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-[14px] transition hover:border-[#2475ed]/35"
                    >
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute -right-4 -top-4 size-[80px] rounded-full blur-2xl ${glowBg}`}
                      />
                      <div className="relative flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-[12px] text-[var(--text-tertiary)]">
                            {item.timeRange}
                          </div>
                        </div>
                        <ToggleSwitch
                          checked={item.autoRecord}
                          onChange={() => toggleUpcomingAutoRecord(item.id)}
                          label={`Auto-record ${item.title}`}
                        />
                      </div>

                      <div className="relative my-[12px] border-t border-dashed border-[var(--border-secondary)]" />

                      <div className="relative flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {item.isLive && (
                            <SemanticBadge variant="red">
                              <span className="size-1.5 animate-pulse rounded-full bg-[#c63435]" />
                              <span>Live</span>
                            </SemanticBadge>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              updateUpcomingField(item.id, {
                                language: item.language === "Eng" ? "Esp" : "Eng",
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            <span>🇺🇸</span>
                            <span>{item.language}</span>
                            <ChevronDown className="size-3 text-[var(--text-tertiary)]" />
                          </button>
                        </div>

                        {item.isLive && (
                          <button
                            type="button"
                            onClick={() =>
                              startLiveRecording(
                                item.title,
                                "https://meet.google.com/ibb-vwcf-nep"
                              )
                            }
                            className="rounded-[6px] border border-[var(--badge-success-border)] bg-[var(--badge-success-shade)] px-2.5 py-1 text-[12px] font-medium text-[var(--badge-success)] transition hover:opacity-85"
                          >
                            Join Now
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </motion.aside>
    </div>
  );
}
