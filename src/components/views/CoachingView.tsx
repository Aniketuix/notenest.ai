"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Cloud,
  Maximize2,
  MoreVertical,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  Share2,
  Volume2,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { UserAvatar } from "@/components/ui/Badge";

const PARTICIPANTS = [
  { name: "Ariana Grande", img: "/assets/avatars/ariana.png", span: "col-span-3" },
  { name: "Harry Kane", img: "/assets/avatars/user-main.png", span: "col-span-3" },
  { name: "Natalie Portman", img: "/assets/avatars/emma.png", span: "col-span-2" },
  { name: "Emma Watson", img: "/assets/video-speaker.png", span: "col-span-2" },
  { name: "Angelina Jolie", img: "/assets/avatars/gal.png", span: "col-span-2" },
];

export function CoachingView() {
  const { coachingCriteria, updateCoachingScore, pushToast } = useWorkspace();
  const [tab, setTab] = useState<"overview" | "scorecard" | "metrics" | "comments">("scorecard");
  const [expandedId, setExpandedId] = useState<string>("cc-1");
  const [playing, setPlaying] = useState(false);
  const [searchQueue, setSearchQueue] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [notes, setNotes] = useState([
    {
      author: "David Miller",
      time: "0:49",
      text: "Great energy in the brainstorm — remember to pause for 2 seconds after customer questions.",
    },
  ]);

  const avgScore = (
    coachingCriteria.reduce((acc, c) => acc + c.score, 0) /
    coachingCriteria.length
  ).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto grid max-w-[1400px] gap-5 lg:grid-cols-12"
    >
      {/* Left Queue Panel (Figma 14325:113743 left) */}
      <div className="flex flex-col rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-4 lg:col-span-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[var(--text-primary)]">
            Coaching
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => pushToast("Filter Applied", "Showing workspace team calls.")}
              className="inline-flex h-[32px] items-center gap-1 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 text-[12px] font-medium text-[var(--text-primary)]"
            >
              <Plus className="size-3.5" />
              <span>Filter</span>
            </button>
            <button
              type="button"
              className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-secondary)]"
            >
              <MoreVertical className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-3 flex h-[38px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3">
          <Search className="size-4 text-[var(--text-tertiary)]" />
          <input
            value={searchQueue}
            onChange={(e) => setSearchQueue(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
          />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <div className="flex size-[64px] items-center justify-center rounded-2xl border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-tertiary)] shadow-xs">
            <Cloud className="size-7" />
          </div>
          <p className="mt-4 max-w-[200px] text-[13px] font-medium text-[var(--text-secondary)]">
            No external meetings in your workspace.
          </p>
        </div>
      </div>

      {/* Right Main Coaching Review Panel (Figma 14325:114125) */}
      <div className="space-y-4 rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-semibold text-[var(--text-primary)]">
              Design Team Brainstorming
            </h1>
            <p className="mt-0.5 text-[12px] text-[var(--text-tertiary)]">
              May 20, 3:30 PM • 04 Participants • Team
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              pushToast("Coaching Sent to David", `Shared scorecard (${avgScore}/5 avg).`)
            }
            className="btn-primary-gradient inline-flex h-[38px] items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium"
          >
            <Share2 className="size-3.5" />
            <span>Send to David</span>
          </button>
        </div>

        {/* 5-Tile Video Grid */}
        <div className="relative overflow-hidden rounded-[16px] bg-[#141720]">
          <div className="grid grid-cols-6 gap-1">
            {PARTICIPANTS.map((p) => (
              <div
                key={p.name}
                className={`relative overflow-hidden ${p.span} h-[150px] sm:h-[175px]`}
              >
                <img src={p.img} alt={p.name} className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
                <span className="absolute left-2.5 top-2.5 rounded-[6px] bg-black/50 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          {/* Player Controls Overlay */}
          <div className="flex items-center justify-between bg-black/65 px-4 py-2.5 text-white backdrop-blur-md">
            <div className="flex items-center gap-2 text-[12px]">
              <Volume2 className="size-4" />
              <span className="rounded bg-white/15 px-2 py-0.5">1x</span>
              <span className="text-white/75">0:23 / 5:32</span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="rounded p-1 hover:bg-white/15">
                <RotateCcw className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="flex size-8 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
              >
                {playing ? (
                  <Pause className="size-4 fill-white" />
                ) : (
                  <Play className="size-4 fill-white" />
                )}
              </button>
              <button type="button" className="rounded p-1 hover:bg-white/15">
                <RotateCw className="size-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="size-4 opacity-80" />
              <Maximize2 className="size-4 opacity-80" />
            </div>
          </div>
        </div>

        {/* Coaching Tabs */}
        <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-[4px]">
          {(["overview", "scorecard", "metrics", "comments"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium capitalize transition ${
                tab === t
                  ? "bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-2xs"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "scorecard" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-[12px] border border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)] px-4 py-2.5">
              <div className="flex items-center gap-2 text-[13px]">
                <span className="text-[var(--text-secondary)]">Scorecard</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  Noter.ai Scorecard
                </span>
              </div>
              <span className="text-[12px] font-semibold text-[#2475ed]">
                Avg: {avgScore} / 5
              </span>
            </div>

            <div className="rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
              <div className="mb-3 flex items-center gap-2.5">
                <UserAvatar
                  src="/assets/avatars/ariana.png"
                  name="Ariana Grande"
                  size={34}
                />
                <div>
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    Ariana Grande
                  </div>
                  <div className="text-[12px] text-[var(--text-tertiary)]">
                    Avg. score {avgScore}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {coachingCriteria.map((criterion) => {
                  const isOpen = expandedId === criterion.id;
                  return (
                    <div
                      key={criterion.id}
                      className="rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isOpen ? "" : criterion.id)
                          }
                          className="flex items-center gap-2 text-[14px] font-medium text-[var(--text-primary)]"
                        >
                          {isOpen ? (
                            <ChevronUp className="size-4 text-[var(--text-tertiary)]" />
                          ) : (
                            <ChevronDown className="size-4 text-[var(--text-tertiary)]" />
                          )}
                          <span>{criterion.title}</span>
                        </button>

                        {/* 1 - 5 Interactive Rating Chips */}
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((n) => {
                            const selected = criterion.score === n;
                            const activeColor =
                              n >= 4
                                ? "bg-[#2475ed] text-white border-[#2475ed]"
                                : n === 3
                                ? "bg-[#c63435] text-white border-[#c63435]"
                                : "bg-[#111111] text-white border-[#111111] dark:bg-white dark:text-black";
                            return (
                              <motion.button
                                key={n}
                                type="button"
                                whileTap={{ scale: 0.88 }}
                                whileHover={{ scale: 1.06 }}
                                onClick={() => updateCoachingScore(criterion.id, n)}
                                className={`flex size-[28px] items-center justify-center rounded-[7px] border text-[12px] font-semibold transition-colors ${
                                  selected
                                    ? activeColor
                                    : "border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[#2475ed]"
                                }`}
                              >
                                {n}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      {isOpen && (
                        <div className="mt-3 flex items-start justify-between gap-3 border-t border-[var(--border-disabled)] pt-3 text-[12px] leading-[18px] text-[var(--text-secondary)]">
                          <p>• {criterion.note}</p>
                          <span className="shrink-0 rounded bg-[var(--bg-primary)] px-2 py-0.5 font-medium text-[var(--text-tertiary)]">
                            {criterion.timestamp}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === "overview" && (
          <div className="space-y-3">
            <div className="rounded-[12px] border border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)] p-4">
              <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                Meeting Outcome
              </h3>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                Team aligned on interactive onboarding scorecard criteria and follow-up cadence.
              </p>
            </div>
          </div>
        )}

        {tab === "metrics" && (
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-[12px] bg-[var(--bg-primary)] p-4">
              <div className="text-[20px] font-semibold text-[#2475ed]">54%</div>
              <div className="text-[12px] text-[var(--text-tertiary)]">Talk Ratio</div>
            </div>
            <div className="rounded-[12px] bg-[var(--bg-primary)] p-4">
              <div className="text-[20px] font-semibold text-[#46a983]">9</div>
              <div className="text-[12px] text-[var(--text-tertiary)]">Open Questions</div>
            </div>
            <div className="rounded-[12px] bg-[var(--bg-primary)] p-4">
              <div className="text-[20px] font-semibold text-[#ffb844]">0:42</div>
              <div className="text-[12px] text-[var(--text-tertiary)]">Longest Monologue</div>
            </div>
          </div>
        )}

        {tab === "comments" && (
          <div className="space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!commentInput.trim()) return;
                setNotes((prev) => [
                  ...prev,
                  { author: "Tahsan", time: "1:12", text: commentInput.trim() },
                ]);
                setCommentInput("");
                pushToast("Coaching Note Added");
              }}
              className="flex gap-2"
            >
              <input
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Write coaching feedback..."
                className="h-[38px] flex-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
              />
              <button
                type="submit"
                className="btn-primary-gradient rounded-[10px] px-4 text-[13px] font-medium"
              >
                Post
              </button>
            </form>
            {notes.map((n, idx) => (
              <div
                key={idx}
                className="rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3 text-[13px]"
              >
                <div className="flex justify-between font-medium text-[var(--text-primary)]">
                  <span>{n.author}</span>
                  <span className="text-[#2475ed]">@{n.time}</span>
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">{n.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
