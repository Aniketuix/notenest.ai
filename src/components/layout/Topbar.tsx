"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Mic,
  Moon,
  Search,
  Sparkles,
  Sun,
  Upload,
  UserPlus,
  Video,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export function Topbar({ onOpenMobileNav }: { onOpenMobileNav?: () => void }) {
  const {
    theme,
    toggleTheme,
    setActiveNav,
    closeMeetingDetail,
    setSearchModalOpen,
    setInviteModalOpen,
    logout,
    startLiveRecording,
    notifications,
    markAllNotificationsRead,
    user,
    pushToast,
  } = useWorkspace();

  const [captureMenuOpen, setCaptureMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const captureRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutside = (e: MouseEvent) => {
      if (captureRef.current && !captureRef.current.contains(e.target as Node)) {
        setCaptureMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-40 flex h-[76px] w-full shrink-0 items-center justify-between border-b border-[#181922] bg-[var(--topbar-bg)] px-4 text-white lg:px-[20px]">
      {/* Left: Mobile Menu + Logo */}
      <div className="flex items-center gap-3">
        {onOpenMobileNav && (
          <button
            type="button"
            onClick={onOpenMobileNav}
            className="flex size-9 items-center justify-center rounded-[8px] border border-[#323846] bg-[#1b2230] text-white/80 hover:text-white lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            closeMeetingDetail();
            setActiveNav("overview");
          }}
          className="flex items-center gap-[8px] transition-opacity hover:opacity-90"
        >
          <img
            src="/assets/logo.svg"
            alt="NoteNest.ai"
            className="size-[36px] shrink-0"
          />
          <span className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-white">
            NoteNest.ai
          </span>
        </button>
      </div>

      {/* Center: Global Search + Capture */}
      <div className="hidden items-center gap-[8px] md:flex">
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="flex h-[38px] w-[280px] items-center justify-between rounded-[8px] border border-[var(--topbar-input-border)] bg-[var(--topbar-input-bg)] px-[10px] text-left transition-colors hover:border-[#465166] lg:w-[331px]"
        >
          <span className="flex items-center gap-[8px] text-[14px] text-[#747b86]">
            <Search className="size-[18px] opacity-70" />
            <span className="truncate">Search by title or keyword</span>
          </span>
          <span className="flex items-center gap-[4px]">
            <kbd className="flex size-[20px] items-center justify-center rounded-[4px] bg-[#232b3d] text-[12px] text-[#99a0ae] shadow-sm">
              ⌘
            </kbd>
            <kbd className="flex size-[20px] items-center justify-center rounded-[4px] bg-[#232b3d] text-[12px] text-[#99a0ae] shadow-sm">
              F
            </kbd>
          </span>
        </button>

        {/* Capture Dropdown */}
        <div className="relative" ref={captureRef}>
          <button
            type="button"
            onClick={() => setCaptureMenuOpen((o) => !o)}
            className="flex h-[38px] items-center gap-[6px] rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] px-[12px] text-[14px] font-medium text-white transition-colors hover:border-[#4b566d] hover:bg-[#232b3d]"
          >
            <Video className="size-[18px] text-white/90" />
            <span>Capture</span>
            <ChevronDown
              className={`size-[16px] text-white/70 transition-transform ${
                captureMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {captureMenuOpen && (
            <div className="absolute left-0 top-[46px] z-50 w-[250px] overflow-hidden rounded-[12px] border border-[#2a3142] bg-[#141926] p-1.5 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  setCaptureMenuOpen(false);
                  startLiveRecording("Harry/David", "https://meet.google.com/ibb-vwcf-nep");
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-left text-[13px] text-white/90 hover:bg-[#21293c]"
              >
                <span className="flex size-7 items-center justify-center rounded-[6px] bg-[#2475ed]/20 text-[#5494f4]">
                  <Video className="size-4" />
                </span>
                <div>
                  <div className="font-medium">Join Live Meeting</div>
                  <div className="text-[11px] text-[#8d96aa]">Auto-join Meet, Zoom or Teams</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCaptureMenuOpen(false);
                  startLiveRecording("Instant Voice Memo", "Local Microphone");
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-left text-[13px] text-white/90 hover:bg-[#21293c]"
              >
                <span className="flex size-7 items-center justify-center rounded-[6px] bg-[#46a983]/20 text-[#46a983]">
                  <Mic className="size-4" />
                </span>
                <div>
                  <div className="font-medium">Record Audio & Transcribe</div>
                  <div className="text-[11px] text-[#8d96aa]">Uses mic + live speech stream</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCaptureMenuOpen(false);
                  closeMeetingDetail();
                  setActiveNav("meetings");
                  pushToast("Upload Ready", "Drop an MP4, MP3 or WAV file in Meetings.");
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-left text-[13px] text-white/90 hover:bg-[#21293c]"
              >
                <span className="flex size-7 items-center justify-center rounded-[6px] bg-[#b651f5]/20 text-[#c87cf8]">
                  <Upload className="size-4" />
                </span>
                <div>
                  <div className="font-medium">Upload Recording</div>
                  <div className="text-[11px] text-[#8d96aa]">Import video/audio for AI notes</div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right: Quick Actions + Theme Toggle + Avatar */}
      <div className="flex items-center gap-[8px] lg:gap-[10px]">
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="flex size-[36px] items-center justify-center rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] text-white/80 hover:text-white md:hidden"
          aria-label="Search"
        >
          <Search className="size-[18px]" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          className="flex size-[36px] items-center justify-center rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] text-white/85 transition-colors hover:border-[#4b566d] hover:text-white"
          aria-label="Toggle color theme"
        >
          {theme === "light" ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
        </button>

        <button
          type="button"
          onClick={() =>
            startLiveRecording("Instant Voice Capture", "https://meet.google.com/ibb-vwcf-nep")
          }
          title="Start Live Voice Recording"
          className="flex size-[36px] items-center justify-center rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] text-white/85 transition-colors hover:border-[#4b566d] hover:text-white"
          aria-label="Start live voice recording"
        >
          <Mic className="size-[18px]" />
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setNotifOpen((o) => !o);
              markAllNotificationsRead();
            }}
            className="relative flex size-[36px] items-center justify-center rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] text-white/85 transition-colors hover:border-[#4b566d] hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="size-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute right-[7px] top-[7px] size-[7px] rounded-full bg-[#2475ed] ring-2 ring-[#1b2230]" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-[46px] z-50 w-[310px] rounded-[12px] border border-[#2a3142] bg-[#141926] p-3 shadow-2xl">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[13px] font-semibold text-white">Notifications</span>
                <span className="text-[11px] text-[#5494f4]">All caught up</span>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-[8px] border border-[#232a3b] bg-[#1a2030] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-white">{n.title}</span>
                      <span className="text-[10px] text-[#8d96aa]">{n.time}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-[15px] text-[#a5aec0]">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setInviteModalOpen(true)}
          className="hidden h-[36px] items-center gap-[6px] rounded-[8px] border border-[var(--topbar-btn-border)] bg-[var(--topbar-input-bg)] px-[12px] text-[14px] font-medium text-white transition-colors hover:border-[#4b566d] hover:bg-[#232b3d] sm:flex"
        >
          <UserPlus className="size-[17px]" />
          <span>Invite</span>
        </button>

        <div className="hidden h-[22px] w-px bg-[#262d3a] sm:block" />

        {/* Profile & Portfolio Flow Menu */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full ring-2 ring-transparent transition hover:ring-[#2475ed]/60"
            aria-label="Account menu"
          >
            <img
              src="/assets/avatars/user-main.png"
              alt={user.name}
              className="size-[36px] rounded-full object-cover"
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-[46px] z-50 w-[235px] overflow-hidden rounded-[12px] border border-[#2a3142] bg-[#141926] p-1.5 shadow-2xl">
              <div className="border-b border-[#232a3b] px-3 py-2">
                <div className="text-[13px] font-semibold text-white">{user.name}</div>
                <div className="truncate text-[11px] text-[#8d96aa]">{user.email}</div>
                <span className="mt-1 inline-flex items-center gap-1 rounded bg-[#2475ed]/20 px-1.5 py-0.5 text-[10px] font-medium text-[#80b4ff]">
                  <Sparkles className="size-2.5" /> {user.plan} Plan
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  closeMeetingDetail();
                  setActiveNav("settings");
                }}
                className="mt-1 flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-[13px] text-white/90 hover:bg-[#21293c]"
              >
                Workspace Settings
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  logout();
                }}
                className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-[13px] text-[#f87171] hover:bg-[#21293c]"
              >
                <LogOut className="size-3.5" /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
