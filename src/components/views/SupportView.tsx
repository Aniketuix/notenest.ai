"use client";

import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  Sparkles,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { NavSection } from "@/types/notenest";

const FLOW_CARDS: {
  title: string;
  desc: string;
  nav?: NavSection;
  action?: "auth" | "upgrade" | "ai" | "live";
}[] = [
  { title: "01. Overview Dashboard", desc: "Hero, Explore Notetaker counters, Personal Assistant & All Meetings rail.", nav: "overview" },
  { title: "02. Ask Fred AI Assistant", desc: "Glassmorphic floating bar, prompt suggestions & cited Q&A.", action: "ai" },
  { title: "03. Meetings & Focus View", desc: "Searchable list + interactive video/transcript/summary workspace.", nav: "meetings" },
  { title: "04. Live Recorder & Calendar", desc: "Meet URL join, live mic waveform & streaming transcript.", action: "live" },
  { title: "05. Analytics & Topics", desc: "Team Insights (8 KPIs + 5 charts) & #Topics trackers.", nav: "analytics" },
  { title: "06. Coaching Scorecards", desc: "5-speaker video grid + 1–5 interactive rubric scoring.", nav: "coaching" },
  { title: "07. Deals Pipeline", desc: "Stage metrics, momentum badges & AI follow-up drawer.", nav: "deals" },
  { title: "08. Voice Agents Studio", desc: "Discover catalog, active toggles & 3-step custom builder.", nav: "voice-agents" },
  { title: "09. Playlists & Stories", desc: "Curated meeting collections & highlight clip story reels.", nav: "stories" },
  { title: "10. Auth & Billing Flows", desc: "Full 7-step Auth flow + Monthly/Annual Upgrade modal.", action: "auth" },
];

export function SupportView() {
  const {
    setActiveNav,
    setAuthModal,
    setAiPopoverOpen,
    startLiveRecording,
    pushToast,
  } = useWorkspace();

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1200px] space-y-6"
    >
      <div className="rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-[12px] bg-[#2475ed]/15 text-[#2475ed]">
              <Compass className="size-5" />
            </span>
            <div>
              <h1 className="text-[20px] font-semibold text-[var(--text-primary)]">
                Support Center & Interactive Flow Map
              </h1>
              <p className="text-[13px] text-[var(--text-tertiary)]">
                Jump directly into any of the 10+ end-to-end NoteNest.ai product flows.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              pushToast("Support Concierge", "Live support ticket #NN-402 opened.")
            }
            className="btn-primary-gradient inline-flex h-[38px] items-center gap-2 rounded-[10px] px-4 text-[13px] font-medium"
          >
            <Headphones className="size-4" />
            <span>Contact Support</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FLOW_CARDS.map((card, idx) => (
          <motion.button
            key={card.title}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.035, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            onClick={() => {
              if (card.nav) setActiveNav(card.nav);
              else if (card.action === "auth") setAuthModal("signin");
              else if (card.action === "ai") setAiPopoverOpen(true);
              else if (card.action === "live")
                startLiveRecording("Harry/David", "https://meet.google.com/ibb-vwcf-nep");
            }}
            className="group flex flex-col justify-between rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 text-left transition-colors hover:border-[#2475ed]/50"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div>
              <div className="flex items-center justify-between">
                <CheckCircle2 className="size-4 text-[#46a983]" />
                <ArrowRight className="size-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-[var(--text-primary)]">
                {card.title}
              </h3>
              <p className="mt-1 text-[12px] leading-[18px] text-[var(--text-tertiary)]">
                {card.desc}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--text-primary)]">
            <BookOpen className="size-4 text-[#2475ed]" />
            <span>Keyboard Shortcuts</span>
          </div>
          <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
            Press <kbd className="rounded border px-1.5 py-0.5 text-[11px]">⌘ F</kbd> or{" "}
            <kbd className="rounded border px-1.5 py-0.5 text-[11px]">⌘ K</kbd> anywhere to open Global Search across meetings, deals, and voice agents.
          </p>
        </div>

        <div className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--text-primary)]">
            <Sparkles className="size-4 text-[#b651f5]" />
            <span>Ask Fred AI Grounding</span>
          </div>
          <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
            Use the floating dark glass AI bar at the bottom of every screen to query action items, topics, upcoming meetings, and sales pipeline status.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
