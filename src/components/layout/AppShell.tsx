"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { AskFredBar } from "@/components/ai/AskFredBar";
import { GlobalModals } from "@/components/modals/GlobalModals";
import { AuthFlowOverlay } from "@/components/auth/AuthFlowOverlay";
import { FlowGuideDock } from "@/components/guide/FlowGuideDock";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();
  const { isEnteringWorkspace } = useWorkspace();

  const isMeetingFocus =
    pathname.startsWith("/meetings/") && pathname !== "/meetings";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: SMOOTH_EASE }}
      className="flex min-h-screen flex-col bg-[var(--bg-primary)]"
    >
      {!isMeetingFocus && (
        <Topbar onOpenMobileNav={() => setMobileNavOpen(true)} />
      )}

      <div className="flex flex-1">
        {!isMeetingFocus && (
          <Sidebar
            mobileOpen={mobileNavOpen}
            onCloseMobile={() => setMobileNavOpen(false)}
          />
        )}

        <main
          className={`min-w-0 flex-1 overflow-x-hidden ${
            isMeetingFocus ? "" : "p-4 pb-[96px] lg:p-[20px] lg:pb-[104px]"
          }`}
        >
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: SMOOTH_EASE }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      <AskFredBar />
      <FlowGuideDock mode="product" />
      <GlobalModals />

      <AnimatePresence>
        {isEnteringWorkspace && (
          <motion.div
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            className="pointer-events-none fixed inset-0 z-50 bg-[#2475ed]/10 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function AuthFrame({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useWorkspace();

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg-primary)]">
      {/* Clean Architectural Grid + Soft Ambient Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(128,136,154,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,136,154,0.1) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.1, 1], x: [0, 14, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 -top-24 size-[420px] rounded-full bg-[#2475ed]/14 blur-[110px]"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.12, 1], x: [0, -16, 0], y: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -right-24 size-[420px] rounded-full bg-[#46a983]/14 blur-[110px]"
      />

      {/* Minimal Auth Top Header */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <img src="/assets/logo.svg" alt="NoteNest.ai" className="size-[34px]" />
          <span className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            NoteNest.ai
          </span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          className="flex size-[38px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs transition hover:border-[#2475ed]/50"
          aria-label="Toggle Light/Dark theme"
        >
          {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </button>
      </header>

      {/* Centered Auth Card */}
      <main className="relative z-20 flex flex-1 items-center justify-center px-4 pb-10 pt-2">
        {children}
      </main>

      <GlobalModals />
    </div>
  );
}

export function AuthShell({
  step,
}: {
  step: "signin" | "signup" | "forgot";
}) {
  return (
    <AuthFrame>
      <AuthFlowOverlay initialStep={step} />
    </AuthFrame>
  );
}
