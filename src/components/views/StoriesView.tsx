"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Filter,
  MoreVertical,
  Play,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { UserAvatar } from "@/components/ui/Badge";
import { StoryItem } from "@/types/notenest";

const ICON_COLOR_MAP: Record<StoryItem["iconColor"], string> = {
  blue: "#2475ed",
  red: "#c63435",
  dark: "#1f2430",
  yellow: "#ffb844",
  purple: "#b651f5",
  pink: "#ff4ffc",
  orange: "#f57c23",
};

export function StoriesView() {
  const { stories, createStory, addStorySection, meetings } = useWorkspace();
  const [tab, setTab] = useState<"stories" | "clips">("stories");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [newStoryOpen, setNewStoryOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  const [storyTitle, setStoryTitle] = useState("");
  const [storyMeeting, setStoryMeeting] = useState(meetings[0]?.title || "Getting Started with Noter.ai");
  const [storyQuote, setStoryQuote] = useState("");
  const [sectionTitle, setSectionTitle] = useState("");
  const [sectionQuote, setSectionQuote] = useState("");

  const filtered = stories.filter(
    (s) =>
      !query.trim() ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.owner.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-4"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
          <button
            type="button"
            onClick={() => setTab("stories")}
            className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
              tab === "stories"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Stories
          </button>
          <button
            type="button"
            onClick={() => setTab("clips")}
            className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
              tab === "clips"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Clips
          </button>
        </div>

        <button
          type="button"
          onClick={() => setNewStoryOpen(true)}
          className="btn-primary-gradient inline-flex h-[40px] items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium"
        >
          <Plus className="size-4" />
          <span>New Story</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-[40px] flex-1 items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
          <Search className="size-4 text-[var(--text-tertiary)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
          />
        </div>
        <button
          type="button"
          className="inline-flex h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)]"
        >
          <Filter className="size-4 text-[var(--text-tertiary)]" />
          <span>Filter</span>
        </button>
      </div>

      {/* Stories / Clips Table (Figma 14325:109368) */}
      <div
        className="overflow-hidden rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)]"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-[13px]">
            <thead className="border-b border-[var(--border-disabled)] bg-[var(--bg-primary)] text-[12px] text-[var(--text-tertiary)]">
              <tr>
                <th className="px-4 py-3 font-medium">Clip Name</th>
                <th className="px-4 py-3 font-medium">Created Date & Time</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Duration</th>
                <th className="px-4 py-3 font-medium">Clips</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-disabled)]">
              {filtered.map((story, idx) => (
                <motion.tr
                  key={story.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveStory(story)}
                  className="cursor-pointer transition-colors hover:bg-[var(--bg-primary-hover)]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor: `${ICON_COLOR_MAP[story.iconColor]}22`,
                          color: ICON_COLOR_MAP[story.iconColor],
                        }}
                        className="flex size-[26px] items-center justify-center rounded-[7px]"
                      >
                        <Play className="size-3 fill-current" />
                      </span>
                      <span className="font-medium text-[var(--text-primary)]">
                        {story.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {story.createdAt}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <UserAvatar
                        src={story.ownerAvatar}
                        name={story.owner}
                        size={26}
                        bgColor={story.ownerColor}
                      />
                      <span className="font-medium text-[var(--text-primary)]">
                        {story.owner}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium" style={{ color: story.durationColor }}>
                    {story.duration}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
                      <Clapperboard className="size-3.5" />
                      <span>Clips {String(story.clipsCount).padStart(2, "0")}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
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

        {/* Pagination Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-disabled)] px-4 py-3 text-[12px] text-[var(--text-tertiary)]">
          <span>Page {page} of 24</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-[30px] items-center gap-1 rounded-[7px] border border-[var(--border-secondary)] px-2.5 text-[var(--text-secondary)]"
            >
              <ChevronLeft className="size-3.5" /> Previous
            </button>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`size-[30px] rounded-[7px] font-medium ${
                  page === n
                    ? "bg-[#2475ed] text-white"
                    : "border border-[var(--border-secondary)] text-[var(--text-secondary)]"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(24, p + 1))}
              className="inline-flex h-[30px] items-center gap-1 rounded-[7px] border border-[var(--border-secondary)] px-2.5 text-[var(--text-secondary)]"
            >
              Next <ChevronRight className="size-3.5" />
            </button>
          </div>
          <span className="rounded-[7px] border border-[var(--border-secondary)] px-2.5 py-1 text-[var(--text-primary)]">
            12 / Page
          </span>
        </div>
      </div>

      {/* New Story Modal (Figma 14325:111168) */}
      <AnimatePresence>
        {newStoryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-[460px] rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[17px] font-semibold text-[var(--text-primary)]">
                  Create New Story Clip
                </h3>
                <button
                  type="button"
                  onClick={() => setNewStoryOpen(false)}
                  className="rounded-lg p-1 text-[var(--text-tertiary)]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createStory(storyTitle, storyMeeting, storyQuote);
                  setStoryTitle("");
                  setStoryQuote("");
                  setNewStoryOpen(false);
                }}
                className="mt-4 space-y-3.5"
              >
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Story Title
                  </label>
                  <input
                    required
                    value={storyTitle}
                    onChange={(e) => setStoryTitle(e.target.value)}
                    placeholder="e.g., Enterprise Security Highlight"
                    className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Source Meeting
                  </label>
                  <select
                    value={storyMeeting}
                    onChange={(e) => setStoryMeeting(e.target.value)}
                    className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                  >
                    {meetings.map((m) => (
                      <option key={m.id}>{m.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Highlight Transcript Quote
                  </label>
                  <textarea
                    rows={3}
                    value={storyQuote}
                    onChange={(e) => setStoryQuote(e.target.value)}
                    placeholder="Paste key customer quote or moment..."
                    className="mt-1 w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3 text-[13px] text-[var(--text-primary)]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewStoryOpen(false)}
                    className="h-[38px] rounded-[10px] border border-[var(--border-secondary)] px-4 text-[13px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary-gradient h-[38px] rounded-[10px] px-5 text-[13px] font-medium"
                  >
                    Create Story
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Story Clip Inspector & Add Section Drawer (Figma 14325:109525 / 14325:111234) */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
            onClick={() => setActiveStory(null)}
          >
            <motion.div
              initial={{ x: 380 }}
              animate={{ x: 0 }}
              exit={{ x: 380 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-[440px] flex-col justify-between overflow-y-auto border-l border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-medium text-[#2475ed]">
                      Story Builder • {activeStory.owner}
                    </span>
                    <h3 className="mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
                      {activeStory.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStory(null)}
                    className="rounded-lg p-1.5 text-[var(--text-tertiary)]"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  {(
                    stories.find((s) => s.id === activeStory.id)?.sections ||
                    activeStory.sections
                  ).map((sec) => (
                    <div
                      key={sec.id}
                      className="rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                          {sec.title}
                        </span>
                        <span className="text-[11px] font-medium text-[#2475ed]">
                          {sec.duration}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                        From: {sec.meetingTitle}
                      </div>
                      <p className="mt-2 text-[12px] leading-[18px] text-[var(--text-secondary)]">
                        &ldquo;{sec.quote}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addStorySection(
                      activeStory.id,
                      sectionTitle,
                      storyMeeting,
                      sectionQuote
                    );
                    setSectionTitle("");
                    setSectionQuote("");
                  }}
                  className="space-y-2.5 rounded-[14px] border border-dashed border-[var(--border-secondary)] p-4"
                >
                  <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                    + Add New Section
                  </div>
                  <input
                    required
                    value={sectionTitle}
                    onChange={(e) => setSectionTitle(e.target.value)}
                    placeholder="Section title..."
                    className="h-[36px] w-full rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[12px] text-[var(--text-primary)]"
                  />
                  <textarea
                    rows={2}
                    required
                    value={sectionQuote}
                    onChange={(e) => setSectionQuote(e.target.value)}
                    placeholder="Clip quote..."
                    className="w-full rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-2.5 text-[12px] text-[var(--text-primary)]"
                  />
                  <button
                    type="submit"
                    className="btn-primary-gradient h-[36px] w-full rounded-[8px] text-[12px] font-medium"
                  >
                    Append Clip to Story
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
