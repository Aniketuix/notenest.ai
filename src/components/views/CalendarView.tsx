"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ChevronDown,
  ChevronLeft,
  Hash,
  Mic,
  Search,
  Settings,
  Square,
  Video,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { ToggleSwitch, UserAvatar } from "@/components/ui/Badge";
import { TranscriptLine } from "@/types/notenest";

const LIVE_STREAM_SCRIPT: Omit<TranscriptLine, "id">[] = [
  {
    speaker: "James Anderson",
    initials: "JA",
    avatar: "/assets/avatars/meeting-1.png",
    accent: "green",
    timestamp: "00:05",
    startSec: 5,
    text: "Hello everyone! Welcome. Today's goal is to brainstorm ideas for a new internal tool. Let's start by briefly outlining the problem or opportunity we are tackling.",
  },
  {
    speaker: "Malala Yousafzai",
    initials: "MY",
    accent: "blue",
    timestamp: "00:14",
    startSec: 14,
    text: "Thanks for kicking us off. I'd like to suggest focusing on making the onboarding process shorter and more interactive—replacing long tutorial screens with a quick hands-on walkthrough.",
  },
  {
    speaker: "Ariana Grande",
    initials: "AG",
    avatar: "/assets/avatars/ariana.png",
    accent: "purple",
    timestamp: "00:24",
    startSec: 24,
    text: "Great point! And if we connect Ask Fred directly to the first checklist item, new teams can experience live summarization within 60 seconds.",
  },
];

export function CalendarView() {
  const {
    upcomingMeetings,
    toggleUpcomingAutoRecord,
    updateUpcomingField,
    liveSession,
    startLiveRecording,
    stopLiveRecording,
    setActiveNav,
    pushToast,
  } = useWorkspace();

  const [meetUrl, setMeetUrl] = useState("https://meet.google.com/ibb-vwcf-nep");
  const [liveLines, setLiveLines] = useState<TranscriptLine[]>([]);
  const [liveQuery, setLiveQuery] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micLevels, setMicLevels] = useState<number[]>([20, 35, 50, 30, 45, 25]);
  const [selectedTemplate, setSelectedTemplate] = useState("Select Template");

  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Stream simulated multi-speaker transcript + elapsed timer when recording is active
  useEffect(() => {
    if (!liveSession?.active) return;

    const initTimer = setTimeout(() => {
      setElapsedSec(0);
      setLiveLines([
        { ...LIVE_STREAM_SCRIPT[0], id: "live-1" },
        { ...LIVE_STREAM_SCRIPT[1], id: "live-2" },
      ]);
    }, 0);

    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);

    const lineTimer = setTimeout(() => {
      setLiveLines((prev) => [
        ...prev,
        { ...LIVE_STREAM_SCRIPT[2], id: "live-3" },
      ]);
    }, 4500);

    // Subtle waveform pulse animation
    const waveTimer = setInterval(() => {
      setMicLevels(
        Array.from({ length: 6 }, () => Math.floor(20 + Math.random() * 70))
      );
    }, 280);

    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
      clearTimeout(lineTimer);
      clearInterval(waveTimer);
    };
  }, [liveSession]);

  // Cleanup real mic if user stops
  useEffect(() => {
    return () => {
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const enableBrowserMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      setMicActive(true);
      pushToast("Microphone Connected", "Live audio waveform capture active.");
    } catch {
      pushToast(
        "Simulated Mic Mode",
        "Browser microphone permission declined — using live simulated audio stream."
      );
    }
  };

  // LIVE RECORDING / TRANSCRIPT VIEW (Figma 14325:109097)
  if (liveSession?.active) {
    const filteredLive = liveLines.filter(
      (l) =>
        !liveQuery.trim() ||
        l.text.toLowerCase().includes(liveQuery.toLowerCase()) ||
        l.speaker.toLowerCase().includes(liveQuery.toLowerCase())
    );

    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-[1360px] overflow-hidden rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-xl"
      >
        {/* Dark Recording Header Bar (Figma 14325:109097 top) */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0d1422] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => stopLiveRecording(liveLines)}
              className="flex size-[38px] items-center justify-center rounded-[10px] border border-[#323846] bg-[#1b2230] text-white hover:bg-[#232b3d]"
              aria-label="Back"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-[8px] bg-[#1b2230]">
                <Video className="size-4 text-[#46a983]" />
              </div>
              <div>
                <div className="text-[15px] font-semibold">{liveSession.title}</div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#c63435]">
                  <span className="size-2 animate-pulse rounded-full bg-[#c63435]" />
                  <span>
                    Recording • {String(Math.floor(elapsedSec / 60)).padStart(2, "0")}:
                    {String(elapsedSec % 60).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Live Audio Waveform Meter */}
            <button
              type="button"
              onClick={enableBrowserMic}
              className="flex h-[38px] items-center gap-2 rounded-[10px] border border-[#323846] bg-[#1b2230] px-3 text-[12px] text-white/90 hover:border-[#2475ed]"
            >
              <Mic className={`size-3.5 ${micActive ? "text-[#46a983]" : "text-white/70"}`} />
              <div className="flex h-4 items-center gap-0.5">
                {micLevels.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.max(20, h)}%` }}
                    className="w-[2.5px] rounded-full bg-[#5494f4] transition-all duration-200"
                  />
                ))}
              </div>
              <span>{micActive ? "Mic Live" : "Enable Mic"}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveNav("settings")}
              className="flex size-[38px] items-center justify-center rounded-[10px] border border-[#323846] bg-[#1b2230] text-white/80 hover:text-white"
            >
              <Settings className="size-4" />
            </button>

            <a
              href={liveSession.meetingUrl.startsWith("http") ? liveSession.meetingUrl : "#"}
              target="_blank"
              rel="noreferrer"
              className="flex h-[38px] items-center rounded-[10px] border border-[#323846] bg-[#1b2230] px-3.5 text-[13px] font-medium text-white hover:bg-[#232b3d]"
            >
              Join Meeting
            </a>

            <button
              type="button"
              onClick={() => stopLiveRecording(liveLines)}
              className="flex h-[38px] items-center gap-1.5 rounded-[10px] bg-[#c63435] px-4 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#b02b2c]"
            >
              <Square className="size-3.5 fill-white" />
              <span>Stop Recording</span>
            </button>

            <button
              type="button"
              onClick={() => stopLiveRecording(liveLines)}
              className="flex size-[38px] items-center justify-center rounded-[10px] border border-[#323846] bg-[#1b2230] text-white/80 hover:text-white"
              aria-label="Close live view"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Live Transcript Body */}
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="size-2.5 animate-pulse rounded-full bg-[#c63435]" />
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
                  {liveSession.title}
                </h2>
              </div>
              <p className="mt-1 text-[12px] text-[var(--text-tertiary)]">
                9:20pm - 9:35pm • 02 Participants • Team
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-1.5 text-[13px]">
              <span className="text-[var(--text-tertiary)]">Template :</span>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="bg-transparent font-medium text-[var(--text-primary)] focus:outline-none"
              >
                <option>Select Template</option>
                <option>Daily Standup Template</option>
                <option>Client Review Notes</option>
                <option>Sales Discovery</option>
              </select>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-[780px] space-y-4">
            <div className="flex h-[42px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
              <Search className="size-4 text-[var(--text-tertiary)]" />
              <input
                value={liveQuery}
                onChange={(e) => setLiveQuery(e.target.value)}
                placeholder="Search transcript..."
                className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            {filteredLive.map((line) => (
              <motion.div
                key={line.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-[14px] border p-4 ${
                  line.accent === "green"
                    ? "border-[var(--badge-success-border)] bg-[var(--badge-success-shade)]"
                    : line.accent === "blue"
                    ? "border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)]"
                    : "border-[var(--badge-purple-border)] bg-[var(--badge-purple-shade)]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <UserAvatar
                    src={line.avatar}
                    name={line.speaker}
                    initials={line.initials}
                    size={28}
                    bgColor={line.accent === "blue" ? "#f472f2" : "#2475ed"}
                  />
                  <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {line.speaker}
                  </span>
                  <span className="ml-auto text-[11px] text-[var(--text-tertiary)]">
                    {line.timestamp}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-[21px] text-[var(--text-secondary)]">
                  {line.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  // STANDARD CALENDAR VIEW (Figma 14325:111030)
  const grouped = upcomingMeetings.reduce<Record<string, typeof upcomingMeetings>>(
    (acc, m) => {
      acc[m.dateGroup] = acc[m.dateGroup] || [];
      acc[m.dateGroup].push(m);
      return acc;
    },
    {}
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1160px] space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Calendar
        </h1>
        <button
          type="button"
          onClick={() => setActiveNav("settings")}
          className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
        >
          <Settings className="size-4 text-[var(--text-tertiary)]" />
          <span>Recording Settings</span>
        </button>
      </div>

      {/* Paste Meeting URL + Record Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          startLiveRecording("Harry/David", meetUrl);
        }}
        className="mx-auto flex max-w-[740px] flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={meetUrl}
          onChange={(e) => setMeetUrl(e.target.value)}
          placeholder="Paste Google Meet, Zoom, or Teams link..."
          className="h-[44px] flex-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-4 text-[14px] text-[var(--text-primary)] focus:border-[#2475ed] focus:outline-none"
        />
        <button
          type="submit"
          className="btn-primary-gradient flex h-[44px] items-center justify-center rounded-[10px] px-7 text-[14px] font-medium"
        >
          Record
        </button>
      </form>

      {/* Upcoming Calendar Cards */}
      <div className="mx-auto max-w-[740px] space-y-6">
        {Object.entries(grouped).map(([dateLabel, items]) => (
          <div key={dateLabel} className="space-y-3">
            <div className="text-[14px] font-medium text-[var(--text-secondary)]">
              {dateLabel === "Today, May 16" ? "Today" : dateLabel}
            </div>
            <div className="space-y-3">
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -2 }}
                  className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#2475ed]/35"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-[6px] bg-[var(--badge-success-shade)] text-[var(--badge-success)]">
                        <Video className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="text-[12px] text-[var(--text-tertiary)]">
                          {item.timeRange}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ToggleSwitch
                        checked={item.autoRecord}
                        onChange={() => toggleUpcomingAutoRecord(item.id)}
                      />
                      <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Record
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[var(--text-tertiary)]">Workspace Access</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateUpcomingField(item.id, {
                            workspaceAccess:
                              item.workspaceAccess === "On"
                                ? "Team Only"
                                : item.workspaceAccess === "Team Only"
                                ? "Private"
                                : "On",
                          })
                        }
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]"
                      >
                        <span>{item.workspaceAccess}</span>
                        <ChevronDown className="size-3.5 text-[var(--text-tertiary)]" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[var(--text-tertiary)]">Template</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateUpcomingField(item.id, {
                            template:
                              item.template === "Select Template"
                                ? "Daily Standup Template"
                                : "Select Template",
                          })
                        }
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]"
                      >
                        <span>{item.template}</span>
                        <ChevronDown className="size-3.5 text-[var(--text-tertiary)]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        startLiveRecording(
                          item.title,
                          "https://meet.google.com/ibb-vwcf-nep",
                          item.template
                        )
                      }
                      className="ml-auto rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-1 text-[12px] font-medium text-[#2475ed] hover:border-[#2475ed]/50"
                    >
                      Launch Live Notetaker →
                    </button>
                  </div>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => pushToast("Tag Added", `#priority added to ${item.title}`)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Hash className="size-3.5" />
                      <span>Add tag</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
