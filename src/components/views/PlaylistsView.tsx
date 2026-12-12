"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  Filter,
  ListMusic,
  Play,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export function PlaylistsView() {
  const { playlists, createPlaylist, meetings, openMeetingDetail } = useWorkspace();
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([meetings[0]?.id].filter(Boolean));

  const filtered = playlists.filter(
    (p) =>
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createPlaylist(title, desc, selectedIds);
    setTitle("");
    setDesc("");
    setModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-6"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-[40px] w-[230px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
            <Search className="size-4 text-[var(--text-tertiary)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search playlists..."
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

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="btn-primary-gradient inline-flex h-[40px] items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium"
        >
          <Plus className="size-4" />
          <span>New Playlist</span>
        </button>
      </div>

      {/* Empty State vs List View (Figma 14325:109149 vs 14325:109212) */}
      {filtered.length === 0 ? (
        <div className="flex min-h-[62vh] flex-col items-center justify-center rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-8 text-center">
          {/* Layered floating card graphic matching Figma */}
          <div className="relative mb-7 h-[155px] w-[300px]">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-6 top-2 flex h-[48px] w-[210px] items-center gap-3 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 shadow-sm"
            >
              <span className="size-6 rounded-[6px] bg-[var(--border-primary)]" />
              <div className="space-y-1.5">
                <div className="h-2 w-24 rounded-full bg-[var(--border-primary)]" />
                <div className="h-2 w-16 rounded-full bg-[var(--border-disabled)]" />
              </div>
              <span className="ml-auto flex size-7 items-center justify-center rounded-full border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-xs">
                <Calendar className="size-3.5 text-[var(--text-tertiary)]" />
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute right-3 top-14 flex h-[48px] w-[215px] items-center gap-3 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 shadow-md"
            >
              <span className="size-6 rounded-[6px] bg-[var(--border-primary)]" />
              <div className="space-y-1.5">
                <div className="h-2 w-24 rounded-full bg-[var(--border-primary)]" />
                <div className="h-2 w-16 rounded-full bg-[var(--border-disabled)]" />
              </div>
              <span className="ml-auto flex size-7 items-center justify-center rounded-full border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-xs">
                <Users className="size-3.5 text-[var(--text-tertiary)]" />
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute bottom-2 left-8 flex h-[48px] w-[215px] items-center gap-3 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 shadow-sm"
            >
              <span className="flex size-7 items-center justify-center rounded-full border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-xs">
                <ListMusic className="size-3.5 text-[var(--text-tertiary)]" />
              </span>
              <div className="space-y-1.5">
                <div className="h-2 w-28 rounded-full bg-[var(--border-primary)]" />
                <div className="h-2 w-16 rounded-full bg-[var(--border-disabled)]" />
              </div>
            </motion.div>
          </div>

          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Create your first playlist
          </h2>
          <p className="mt-1.5 max-w-[340px] text-[13px] leading-[19px] text-[var(--text-tertiary)]">
            A playlist is a group of meetings you&apos;ve created or were invited to. Get started by creating your first playlist.
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-primary-gradient mt-5 inline-flex h-[40px] items-center gap-1.5 rounded-[10px] px-5 text-[13px] font-medium"
          >
            <Plus className="size-4" />
            <span>New Playlist</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pl, idx) => (
            <motion.div
              key={pl.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex items-start justify-between">
                <div className="flex size-[42px] items-center justify-center rounded-[12px] bg-[#2475ed]/15 text-[#2475ed]">
                  <ListMusic className="size-5" />
                </div>
                <span className="text-[11px] text-[var(--text-tertiary)]">
                  {pl.createdAt}
                </span>
              </div>
              <h3 className="mt-3 text-[16px] font-semibold text-[var(--text-primary)]">
                {pl.title}
              </h3>
              <p className="mt-1 text-[13px] text-[var(--text-tertiary)]">
                {pl.description}
              </p>

              <div className="mt-4 space-y-2 border-t border-[var(--border-disabled)] pt-3">
                {pl.meetingIds.map((mid) => {
                  const m = meetings.find((x) => x.id === mid);
                  if (!m) return null;
                  return (
                    <button
                      key={mid}
                      type="button"
                      onClick={() => openMeetingDetail(m.id)}
                      className="flex w-full items-center justify-between rounded-[8px] bg-[var(--bg-primary)] px-3 py-2 text-left text-[12px] hover:bg-[var(--bg-secondary-hover)]"
                    >
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {m.title}
                      </span>
                      <Play className="size-3.5 shrink-0 text-[#2475ed]" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create Playlist Modal (Figma 14325:109878) */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-[480px] rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[17px] font-semibold text-[var(--text-primary)]">
                  Create Untitled Playlist
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="mt-4 space-y-4">
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Playlist Title
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Q2 Customer Discovery Reels"
                    className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Description
                  </label>
                  <input
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Key highlights for product & sales leadership..."
                    className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Select Meetings to Include
                  </label>
                  <div className="mt-1.5 max-h-[160px] space-y-1.5 overflow-y-auto rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-2">
                    {meetings.map((m) => {
                      const checked = selectedIds.includes(m.id);
                      return (
                        <label
                          key={m.id}
                          className="flex cursor-pointer items-center gap-2.5 rounded-[7px] px-2 py-1.5 text-[12px] hover:bg-[var(--bg-secondary)]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                checked
                                  ? prev.filter((id) => id !== m.id)
                                  : [...prev, m.id]
                              )
                            }
                            className="accent-[#2475ed]"
                          />
                          <span className="truncate font-medium text-[var(--text-primary)]">
                            {m.title}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-[38px] rounded-[10px] border border-[var(--border-secondary)] px-4 text-[13px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary-gradient h-[38px] rounded-[10px] px-5 text-[13px] font-medium"
                  >
                    Create Playlist
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
