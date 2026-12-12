"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  Captions,
  ChevronLeft,
  Copy,
  Eye,
  Hash,
  Link2,
  Maximize2,
  MoreVertical,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Users,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { UserAvatar } from "@/components/ui/Badge";

function formatSec(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MeetingDetailView({ meetingId }: { meetingId: string }) {
  const {
    meetings,
    closeMeetingDetail,
    toggleActionItem,
    addMeetingComment,
    addMeetingTag,
    sendAiPrompt,
    createStory,
    pushToast,
  } = useWorkspace();

  const meeting = meetings.find((m) => m.id === meetingId) || meetings[0];

  const [leftTab, setLeftTab] = useState<"summary" | "chapters" | "transcript">("summary");
  const [rightTab, setRightTab] = useState<
    "timeline" | "clips" | "comments" | "trackers" | "metrics" | "scorecard"
  >("timeline");
  const [transcriptQuery, setTranscriptQuery] = useState("");
  const [commentText, setCommentText] = useState("");
  const [tagInputOpen, setTagInputOpen] = useState(false);
  const [tagText, setTagText] = useState("");

  // Interactive media player state
  const [playing, setPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(12);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5 | 2>(1);
  const [captionsOn, setCaptionsOn] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + playbackRate >= meeting.durationSec) {
          setPlaying(false);
          return 0;
        }
        return prev + playbackRate;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [playing, playbackRate, meeting.durationSec]);

  const activeChapter =
    [...meeting.chapters]
      .reverse()
      .find((c) => currentSec >= c.startSec) || meeting.chapters[0];

  const activeTranscriptLine =
    [...meeting.transcript]
      .reverse()
      .find((t) => currentSec >= t.startSec) || meeting.transcript[0];

  const filteredTranscript = meeting.transcript.filter(
    (t) =>
      !transcriptQuery.trim() ||
      t.text.toLowerCase().includes(transcriptQuery.toLowerCase()) ||
      t.speaker.toLowerCase().includes(transcriptQuery.toLowerCase())
  );

  const progressPct = Math.min(100, (currentSec / meeting.durationSec) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-[var(--bg-primary-hover)] pb-24"
    >
      {/* Top Header (Figma 14325:108554) */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-5 py-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeMeetingDetail}
            className="flex size-[40px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs hover:bg-[var(--bg-secondary-hover)]"
            aria-label="Back to meetings"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div>
            <h1 className="text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-[var(--text-primary)]">
              {meeting.title}
            </h1>
            <div className="mt-0.5 flex flex-wrap items-center gap-3 text-[12px] text-[var(--text-tertiary)]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5" /> {meeting.timeRange}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="size-3.5" /> {meeting.team}
              </span>
              <span className="inline-flex items-center gap-1">
                <Zap className="size-3.5" /> {String(meeting.tags.length).padStart(2, "0")}
              </span>
              <span className="inline-flex items-center gap-1">
                <Eye className="size-3.5" /> {String(meeting.views).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              sendAiPrompt(
                `Summarize key takeaways and action items from "${meeting.title}"`
              )
            }
            className="inline-flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3 text-[13px] font-medium text-[var(--text-primary)] shadow-2xs hover:border-[#2475ed]/50"
          >
            <Sparkles className="size-4 text-[#2475ed]" />
            <span>Ask AI</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setTagInputOpen((o) => !o)}
              className="inline-flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3 text-[13px] font-medium text-[var(--text-primary)] shadow-2xs hover:bg-[var(--bg-secondary-hover)]"
            >
              <Hash className="size-3.5 text-[var(--text-tertiary)]" />
              <span>Tags ({String(meeting.tags.length).padStart(2, "0")})</span>
            </button>
            {tagInputOpen && (
              <div className="absolute right-0 top-[44px] z-40 w-[230px] rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-3 shadow-xl">
                <div className="mb-2 flex flex-wrap gap-1">
                  {meeting.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-[5px] bg-[var(--badge-blue-shade)] px-2 py-0.5 text-[11px] font-medium text-[var(--badge-blue)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addMeetingTag(meeting.id, tagText);
                    setTagText("");
                  }}
                  className="flex gap-1.5"
                >
                  <input
                    value={tagText}
                    onChange={(e) => setTagText(e.target.value)}
                    placeholder="Add #tag..."
                    className="h-[32px] flex-1 rounded-[7px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2 text-[12px] text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-[7px] bg-[#2475ed] px-2.5 text-[11px] font-medium text-white"
                  >
                    Add
                  </button>
                </form>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              pushToast("Meeting Link Copied");
            }}
            className="flex size-[38px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Copy Link"
          >
            <Link2 className="size-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              pushToast("Shared with Team", `${meeting.title} shared to workspace channel.`)
            }
            className="flex size-[38px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Share"
          >
            <Share2 className="size-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              createStory(
                `${meeting.title} Highlight`,
                meeting.title,
                meeting.outcomes[0]?.text || meeting.purpose
              )
            }
            className="flex size-[38px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Save highlight to Stories"
          >
            <MoreVertical className="size-4" />
          </button>

          <button
            type="button"
            onClick={closeMeetingDetail}
            className="flex size-[38px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Close meeting view"
          >
            <X className="size-4" />
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="mx-auto grid max-w-[1440px] gap-6 p-5 lg:grid-cols-12 lg:p-6">
        {/* Left Column: Summary / Chapters / Transcript */}
        <div className="space-y-4 lg:col-span-6">
          {/* Left Tab Switcher */}
          <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
            {[
              { id: "summary" as const, label: "Summary" },
              { id: "chapters" as const, label: "Chapters" },
              { id: "transcript" as const, label: "Transcript" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setLeftTab(t.id)}
                className={`relative rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
                  leftTab === t.id
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {leftTab === t.id && (
                  <motion.span
                    layoutId="meeting-left-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[7px] bg-[var(--bg-primary)] shadow-2xs"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>

          {leftTab === "summary" && (
            <div className="space-y-4">
              {/* Purpose Card */}
              <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
                    Meeting Summary
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(meeting.purpose);
                        pushToast("Summary Copied");
                      }}
                      className="inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
                    >
                      <Copy className="size-3.5" />
                      <span>Copy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        pushToast("Sent to Slack", "Meeting summary posted to #product-sync.")
                      }
                      className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[#2475ed]"
                      title="Send summary"
                    >
                      <Send className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-[12px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] p-4">
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    Purpose
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[20px] text-[var(--text-secondary)]">
                    {meeting.purpose}
                  </p>
                </div>
              </div>

              {/* Chapters Card */}
              <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  Chapters
                </h3>
                <div className="mt-3 divide-y divide-[var(--border-disabled)] rounded-[12px] border border-[var(--border-disabled)] bg-[var(--bg-primary)]">
                  {meeting.chapters.map((chap) => (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => {
                        setCurrentSec(chap.startSec);
                        setPlaying(true);
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-[var(--bg-secondary-hover)]"
                    >
                      <span className="text-[13px] font-medium text-[var(--text-primary)]">
                        {chap.title}
                      </span>
                      <span className="rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-tertiary)]">
                        {chap.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Outcomes Card */}
              <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  Outcomes
                </h3>
                <div className="mt-3 divide-y divide-[var(--border-disabled)] rounded-[12px] border border-[var(--border-disabled)] bg-[var(--bg-primary)]">
                  {meeting.outcomes.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        setCurrentSec(o.startSec);
                        setPlaying(true);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[var(--bg-secondary-hover)]"
                    >
                      <span className="truncate text-[13px] text-[var(--text-secondary)]">
                        • {o.text}
                      </span>
                      <span className="shrink-0 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[#2475ed]">
                        {o.timestamp}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Items Card */}
              <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  Action Items
                </h3>
                <div className="mt-3 space-y-3 rounded-[12px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] p-4">
                  {meeting.actionItems.map((item) => (
                    <div key={item.id} className="space-y-2">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2.5 py-1">
                        <UserAvatar
                          src={item.assigneeAvatar}
                          name={item.assignee}
                          size={18}
                          bgColor={item.assigneeColor || "#72b9f1"}
                        />
                        <span className="text-[12px] font-medium text-[var(--text-primary)]">
                          {item.assignee}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[var(--text-secondary)]">
                          <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => toggleActionItem(meeting.id, item.id)}
                            className="size-4 rounded border-[var(--border-secondary)] accent-[#2475ed]"
                          />
                          <span className={item.completed ? "line-through opacity-60" : ""}>
                            {item.text}
                          </span>
                        </label>
                        <span className="shrink-0 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-tertiary)]">
                          {item.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  pushToast("Custom Template", "Template selector opened for this meeting.")
                }
                className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-4 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
              >
                <Plus className="size-4" />
                <span>Add Customer Template</span>
              </button>
            </div>
          )}

          {leftTab === "chapters" && (
            <div className="space-y-3">
              {meeting.chapters.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    setCurrentSec(c.startSec);
                    setPlaying(true);
                  }}
                  className="cursor-pointer rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 transition hover:border-[#2475ed]/50"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {c.title}
                    </h3>
                    <span className="rounded-[6px] bg-[var(--badge-blue-shade)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--badge-blue)]">
                      {c.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-[20px] text-[var(--text-secondary)]">
                    {c.summary}
                  </p>
                </div>
              ))}
            </div>
          )}

          {leftTab === "transcript" && (
            <div className="space-y-3">
              <div className="flex h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
                <Search className="size-4 text-[var(--text-tertiary)]" />
                <input
                  value={transcriptQuery}
                  onChange={(e) => setTranscriptQuery(e.target.value)}
                  placeholder="Search transcript..."
                  className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <div className="space-y-3">
                {filteredTranscript.map((line) => {
                  const styleMap = {
                    green:
                      "border-[var(--badge-success-border)] bg-[var(--badge-success-shade)]",
                    blue: "border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)]",
                    purple:
                      "border-[var(--badge-purple-border)] bg-[var(--badge-purple-shade)]",
                    amber:
                      "border-[var(--badge-yellow-border)] bg-[var(--badge-yellow-shade)]",
                  };
                  return (
                    <div
                      key={line.id}
                      onClick={() => {
                        setCurrentSec(line.startSec);
                        setPlaying(true);
                      }}
                      className={`cursor-pointer rounded-[14px] border p-4 transition hover:brightness-[0.98] ${
                        styleMap[line.accent]
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <UserAvatar
                            src={line.avatar}
                            name={line.speaker}
                            initials={line.initials}
                            size={28}
                          />
                          <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                            {line.speaker}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              createStory(
                                `${line.speaker} Clip`,
                                meeting.title,
                                line.text
                              );
                            }}
                            className="rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            + Clip
                          </button>
                          <span className="text-[12px] font-medium text-[var(--text-tertiary)]">
                            {line.timestamp}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2.5 text-[13px] leading-[20px] text-[var(--text-secondary)]">
                        {line.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Video Player + Speaker Timeline / Clips / Comments / Scorecard */}
        <div className="space-y-4 lg:col-span-6">
          {/* Interactive Video Frame (Figma 14325:108553 right) */}
          <div className="relative overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[#141720] shadow-lg">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/assets/video-speaker.png"
                alt={meeting.title}
                className={`size-full object-cover transition-transform duration-700 ${
                  playing ? "scale-[1.02]" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />

              {/* Live Captions Overlay */}
              {captionsOn && activeTranscriptLine && (
                <div className="absolute bottom-[74px] left-1/2 w-[88%] -translate-x-1/2 rounded-[10px] bg-black/65 px-3.5 py-2 text-center text-[12px] leading-[17px] text-white backdrop-blur-md">
                  <span className="font-semibold text-[#80b4ff]">
                    {activeTranscriptLine.speaker}:{" "}
                  </span>
                  {activeTranscriptLine.text}
                </div>
              )}

              {/* Bottom Video Controls Overlay */}
              <div className="absolute inset-x-0 bottom-0 space-y-2.5 p-4">
                <div className="flex items-center justify-between text-[12px] text-white">
                  <span className="rounded-[6px] bg-black/50 px-2.5 py-1 font-medium backdrop-blur-xs">
                    {formatSec(currentSec)}/{meeting.durationLabel}
                  </span>
                  <span className="rounded-[6px] bg-black/50 px-2.5 py-1 font-medium backdrop-blur-xs">
                    {activeChapter?.title.replace(/^\d+\.\s*/, "")}
                  </span>
                </div>

                {/* Scrub Bar */}
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.max(
                      0,
                      Math.min(1, (e.clientX - rect.left) / rect.width)
                    );
                    setCurrentSec(Math.round(pct * meeting.durationSec));
                  }}
                  className="group relative h-[5px] w-full cursor-pointer rounded-full bg-white/30"
                >
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full rounded-full bg-[#2475ed]"
                  />
                  <div
                    style={{ left: `${progressPct}%` }}
                    className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md"
                  />
                </div>

                {/* Player Buttons */}
                <div className="flex items-center justify-between pt-0.5 text-white">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => pushToast("Audio Unmuted")}
                      className="flex size-8 items-center justify-center rounded-[8px] bg-white/15 backdrop-blur-xs hover:bg-white/25"
                    >
                      <Volume2 className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPlaybackRate((r) => (r === 1 ? 1.5 : r === 1.5 ? 2 : 1))
                      }
                      className="flex h-8 items-center justify-center rounded-[8px] bg-white/15 px-2.5 text-[12px] font-medium backdrop-blur-xs hover:bg-white/25"
                    >
                      {playbackRate}x
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCurrentSec((s) => Math.max(0, s - 10))}
                      className="flex size-8 items-center justify-center rounded-[8px] bg-white/15 backdrop-blur-xs hover:bg-white/25"
                      title="Rewind 10s"
                    >
                      <RotateCcw className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="flex size-9 items-center justify-center rounded-[10px] bg-white/25 backdrop-blur-xs hover:bg-white/35"
                      aria-label={playing ? "Pause" : "Play"}
                    >
                      {playing ? (
                        <Pause className="size-4 fill-white" />
                      ) : (
                        <Play className="size-4 fill-white" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentSec((s) => Math.min(meeting.durationSec, s + 10))
                      }
                      className="flex size-8 items-center justify-center rounded-[8px] bg-white/15 backdrop-blur-xs hover:bg-white/25"
                      title="Forward 10s"
                    >
                      <RotateCw className="size-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCaptionsOn((c) => !c)}
                      className={`flex size-8 items-center justify-center rounded-[8px] backdrop-blur-xs ${
                        captionsOn ? "bg-[#2475ed]" : "bg-white/15"
                      }`}
                      title="Toggle Live Captions"
                    >
                      <Captions className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => pushToast("Video Settings", "1080p HD Stream")}
                      className="flex size-8 items-center justify-center rounded-[8px] bg-white/15 backdrop-blur-xs hover:bg-white/25"
                    >
                      <Settings className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => pushToast("Fullscreen Player", "Theater mode ready.")}
                      className="flex size-8 items-center justify-center rounded-[8px] bg-white/15 backdrop-blur-xs hover:bg-white/25"
                    >
                      <Maximize2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bottom Tabs */}
          <div className="flex flex-wrap gap-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
            {(
              [
                { id: "timeline", label: "Timeline" },
                { id: "clips", label: "Clips" },
                { id: "comments", label: "Comments" },
                { id: "trackers", label: "Trackers" },
                { id: "metrics", label: "Metrics" },
                { id: "scorecard", label: "Scorecard" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setRightTab(t.id)}
                className={`rounded-[7px] px-3 py-1.5 text-[12px] font-medium transition ${
                  rightTab === t.id
                    ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                    : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
            {rightTab === "timeline" && (
              <div className="space-y-5">
                {meeting.speakerTracks.map((track) => (
                  <div key={track.name} className="space-y-2">
                    <div className="flex items-center justify-between text-[13px]">
                      <div className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                        <span className="flex size-6 items-center justify-center rounded-[6px] border border-[var(--border-secondary)] bg-[var(--bg-primary)]">
                          <Play className="size-3 fill-current" />
                        </span>
                        <span>{track.name}</span>
                      </div>
                      <span className="text-[var(--text-tertiary)]">
                        {track.percentage}% - {track.duration}
                      </span>
                    </div>
                    <div className="relative h-[6px] w-full overflow-hidden rounded-full bg-[var(--bg-secondary-hover)]">
                      {track.segments.map((seg, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ width: 0 }}
                          animate={{ width: `${seg.width}%` }}
                          transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          style={{ left: `${seg.start}%` }}
                          className="absolute top-0 h-full rounded-full bg-[#2475ed]"
                        />
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                  <span>Comments</span>
                  <span>{meeting.comments.length} ›</span>
                </div>
                <div className="h-[5px] w-full rounded-full bg-[var(--bg-secondary-hover)]" />

                <div className="flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                  <span>Clips</span>
                  <span>0 ›</span>
                </div>
                <div className="h-[5px] w-full rounded-full bg-[var(--bg-secondary-hover)]" />
              </div>
            )}

            {rightTab === "comments" && (
              <div className="space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addMeetingComment(meeting.id, commentText, formatSec(currentSec));
                    setCommentText("");
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={`Add comment at ${formatSec(currentSec)}...`}
                    className="h-[38px] flex-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-[10px] bg-[#2475ed] px-4 text-[13px] font-medium text-white"
                  >
                    Post
                  </button>
                </form>

                {meeting.comments.length === 0 ? (
                  <p className="text-[13px] text-[var(--text-tertiary)]">
                    No comments yet. Pin a note to the current timestamp above.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {meeting.comments.map((cm) => (
                      <div
                        key={cm.id}
                        className="rounded-[12px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] p-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <UserAvatar src={cm.avatar} name={cm.author} size={24} />
                            <span className="text-[13px] font-medium text-[var(--text-primary)]">
                              {cm.author}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#2475ed]">
                            @{cm.timestamp} • {cm.createdAt}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
                          {cm.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {rightTab === "clips" && (
              <div className="space-y-3 text-center">
                <p className="text-[13px] text-[var(--text-tertiary)]">
                  Click any outcome or transcript card to turn a key moment into a Story Clip.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    createStory(
                      `${meeting.title} Clip`,
                      meeting.title,
                      meeting.outcomes[0]?.text || meeting.purpose
                    )
                  }
                  className="btn-primary-gradient inline-flex h-[36px] items-center gap-1.5 rounded-[9px] px-4 text-[12px] font-medium"
                >
                  <Plus className="size-3.5" /> Create Clip at {formatSec(currentSec)}
                </button>
              </div>
            )}

            {rightTab === "trackers" && (
              <div className="flex flex-wrap gap-2">
                {["#CRM-sync", "#product-insights", "#onboarding", "#clipping"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-[8px] border border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)] px-3 py-1.5 text-[12px] font-medium text-[var(--badge-blue)]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            )}

            {rightTab === "metrics" && (
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-[12px] bg-[var(--bg-primary)] p-3">
                  <div className="text-[18px] font-semibold text-[var(--text-primary)]">
                    138 wpm
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">Talk Speed</div>
                </div>
                <div className="rounded-[12px] bg-[var(--bg-primary)] p-3">
                  <div className="text-[18px] font-semibold text-[#46a983]">82%</div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">Positive Tone</div>
                </div>
                <div className="rounded-[12px] bg-[var(--bg-primary)] p-3">
                  <div className="text-[18px] font-semibold text-[#2475ed]">6</div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">Questions Asked</div>
                </div>
              </div>
            )}

            {rightTab === "scorecard" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[var(--text-primary)]">
                    Discovery Clarity
                  </span>
                  <span className="font-semibold text-[#2475ed]">92 / 100</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-secondary-hover)]">
                  <div className="h-2 w-[92%] rounded-full bg-[#2475ed]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
