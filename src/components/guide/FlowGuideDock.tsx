"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ChevronRight,
  Compass,
  LogOut,
  Mic,
  Sparkles,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

interface FlowStep {
  id: string;
  num: string;
  label: string;
  hint: string;
  action: () => void;
}

export function FlowGuideDock({ mode }: { mode: "auth" | "product" }) {
  const {
    authModal,
    setAuthModal,
    setActiveNav,
    setAiPopoverOpen,
    openMeetingDetail,
    startLiveRecording,
    setUpgradeModalOpen,
    logout,
    meetings,
    activeNav,
  } = useWorkspace();

  const [open, setOpen] = useState(false);
  const [visited, setVisited] = useState<string[]>(["overview"]);

  const markVisited = (id: string) => {
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  if (mode === "auth") {
    const step = authModal || "signin";
    const authSteps = [
      {
        id: "signin",
        num: "01",
        title: "Sign In",
        desc: "Use pre-filled demo or Google/Outlook/Zoom SSO",
        active: step === "signin",
        onClick: () => setAuthModal("signin"),
      },
      {
        id: "signup",
        num: "02",
        title: "Sign Up",
        desc: "Create account -> Verify email & 6-digit OTP",
        active: step === "signup" || step === "check-email" || step === "otp",
        onClick: () => setAuthModal("signup"),
      },
      {
        id: "forgot",
        num: "03",
        title: "Reset Password",
        desc: "Forgot password -> OTP -> New password",
        active: step === "forgot" || step === "new-password" || step === "success",
        onClick: () => setAuthModal("forgot"),
      },
      {
        id: "dashboard",
        num: "04",
        title: "Dashboard & Ask AI",
        desc: "Log in to unlock Ask Fred AI & 12 live modules",
        active: false,
        onClick: () => setAuthModal("signin"),
      },
    ];

    return (
      <div className="relative z-20 mx-auto w-full max-w-[920px] px-4 pb-5 pt-2">
        <div
          className="rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)]/90 p-3 backdrop-blur-md"
          style={{ boxShadow: "var(--surface-elevated-shadow)" }}
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]">
              <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#2475ed]/15 text-[#2475ed]">
                <Compass className="size-3.5" />
              </span>
              <span>How This Prototype Works — End-to-End Flow</span>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">
              Click <strong>Log In</strong> above or pick any auth step below
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {authSteps.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={s.onClick}
                className={`flex flex-col items-start rounded-[11px] border p-2.5 text-left transition ${
                  s.active
                    ? "border-[#2475ed]/50 bg-[var(--primary-25)] dark:bg-[#101f3c]"
                    : "border-[var(--border-disabled)] bg-[var(--bg-primary)] hover:border-[#2475ed]/35"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-[10px] font-semibold ${
                      s.active ? "text-[#2475ed]" : "text-[var(--text-tertiary)]"
                    }`}
                  >
                    STEP {s.num}
                  </span>
                  <ChevronRight className="size-3 text-[var(--text-tertiary)]" />
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[var(--text-primary)]">
                  {s.title}
                </div>
                <div className="mt-0.5 text-[11px] leading-[14px] text-[var(--text-tertiary)]">
                  {s.desc}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PRODUCT MODE: Non-intrusive bottom-right Flow Guide Pill + Expandable Walkthrough Card
  const productSteps: FlowStep[] = [
    {
      id: "ai",
      num: "01",
      label: "Ask Fred AI",
      hint: "Open prompt suggestions & stream cited answers",
      action: () => {
        markVisited("ai");
        setAiPopoverOpen(true);
      },
    },
    {
      id: "meeting-detail",
      num: "02",
      label: "Meeting Summary & Video",
      hint: "Play meeting video, chapters, transcript & tasks",
      action: () => {
        markVisited("meeting-detail");
        openMeetingDetail(meetings[0]?.id || "getting-started-noter");
      },
    },
    {
      id: "live",
      num: "03",
      label: "Live Recorder & Transcript",
      hint: "Join Meet URL with mic waveform & save notes",
      action: () => {
        markVisited("live");
        startLiveRecording("Meeting with Stakeholder", "https://meet.google.com/ibb-vwcf-nep");
      },
    },
    {
      id: "analytics",
      num: "04",
      label: "Team & Topics Analytics",
      hint: "View 8 KPIs, 5 charts & #Topics trackers",
      action: () => {
        markVisited("analytics");
        setActiveNav("analytics");
      },
    },
    {
      id: "voice-agents",
      num: "05",
      label: "Voice Agents Studio",
      hint: "Activate agents or build a 3-step custom agent",
      action: () => {
        markVisited("voice-agents");
        setActiveNav("voice-agents");
      },
    },
    {
      id: "coaching",
      num: "06",
      label: "Coaching & Deals",
      hint: "Score 1–5 call rubrics or inspect sales deals",
      action: () => {
        markVisited("coaching");
        setActiveNav("coaching");
      },
    },
    {
      id: "upgrade",
      num: "07",
      label: "Upgrade Plan & Settings",
      hint: "Compare Monthly/Annual tiers & workspace config",
      action: () => {
        markVisited("upgrade");
        setUpgradeModalOpen(true);
      },
    },
  ];

  return (
    <div className="fixed bottom-[20px] right-[16px] z-40 hidden flex-col items-end gap-2 md:flex">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[330px] overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-secondary)] bg-[var(--bg-primary)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-[6px] bg-[#2475ed] text-white">
                  <Compass className="size-3.5" />
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                    Interactive Flow Guide
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">
                    Click any step to jump & test live
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                aria-label="Close Flow Guide"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[340px] space-y-1.5 overflow-y-auto p-3">
              {productSteps.map((s) => {
                const done = visited.includes(s.id) || activeNav === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      s.action();
                      setOpen(false);
                    }}
                    className="group flex w-full items-start gap-2.5 rounded-[10px] border border-[var(--border-disabled)] bg-[var(--bg-primary)] p-2.5 text-left transition hover:border-[#2475ed]/50"
                  >
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                        done
                          ? "bg-[var(--badge-success-shade)] text-[var(--badge-success)]"
                          : "bg-[var(--badge-blue-shade)] text-[#2475ed]"
                      }`}
                    >
                      {done ? <CheckCircle2 className="size-3.5" /> : s.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between text-[12px] font-semibold text-[var(--text-primary)]">
                        <span>{s.label}</span>
                        <ChevronRight className="size-3.5 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {s.hint}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  startLiveRecording("Demo Capture", "https://meet.google.com/ibb-vwcf-nep");
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2475ed] hover:underline"
              >
                <Mic className="size-3" /> Quick Record
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-tertiary)] hover:text-[#c63435]"
              >
                <LogOut className="size-3" /> Replay Login Flow
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Right Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-[44px] items-center gap-2 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[12px] font-medium text-[var(--text-primary)] shadow-lg transition hover:border-[#2475ed]/50"
      >
        <span className="flex size-6 items-center justify-center rounded-[6px] bg-[#2475ed]/15 text-[#2475ed]">
          <Sparkles className="size-3.5" />
        </span>
        <span>Flow Guide</span>
        <span className="rounded-full bg-[var(--bg-primary)] px-1.5 py-0.5 text-[10px] text-[var(--text-tertiary)]">
          7 steps
        </span>
      </button>
    </div>
  );
}
