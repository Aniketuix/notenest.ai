"use client";

import React from "react";
import { motion } from "motion/react";
import {
  BarChart3,
  Calendar,
  Crown,
  HelpCircle,
  Home,
  ListMusic,
  Megaphone,
  PanelLeftClose,
  PanelLeftOpen,
  PlaySquare,
  Radio,
  RefreshCw,
  Settings,
  Sparkles,
  Video,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { NavSection } from "@/types/notenest";

const MAIN_MENU: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "meetings", label: "Meetings", icon: Video },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "playlists", label: "Playlists", icon: ListMusic },
  { id: "stories", label: "Stories", icon: PlaySquare },
  { id: "voice-agents", label: "Voice Agents", icon: Radio },
  { id: "coaching", label: "Coaching", icon: Megaphone },
  { id: "deals", label: "Deals", icon: RefreshCw },
];

const OTHERS_MENU: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "integrations", label: "Integrations", icon: Sparkles },
  { id: "support", label: "Support Center", icon: HelpCircle },
];

export function Sidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}) {
  const {
    activeNav,
    setActiveNav,
    sidebarCollapsed,
    setSidebarCollapsed,
    closeMeetingDetail,
    setUpgradeModalOpen,
    user,
  } = useWorkspace();

  // Settings uses compact icon-only rail as in Figma `General Settings` (14325:110621)
  const isCompact = sidebarCollapsed || activeNav === "settings";

  const handleNav = (id: NavSection) => {
    closeMeetingDetail();
    setActiveNav(id);
    onCloseMobile?.();
  };

  const renderContent = () => (
    <div className="flex h-full flex-col justify-between">
      {/* Top menus */}
      <div className="space-y-[20px]">
        <div>
          <div className="mb-[8px] flex items-center justify-between px-1">
            {!isCompact && (
              <span className="text-[12px] font-normal leading-[16px] tracking-[-0.02em] text-[var(--text-tertiary)]">
                Main Menu
              </span>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden rounded-[6px] p-1 text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-secondary-hover)] hover:text-[var(--text-primary)] lg:inline-flex"
              aria-label={isCompact ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCompact ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </button>
          </div>

          <nav className="flex flex-col gap-[4px]">
            {MAIN_MENU.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  title={isCompact ? item.label : undefined}
                  className={`group relative flex w-full items-center gap-[8px] rounded-[10px] border border-transparent p-[8px] text-[14px] leading-[20px] tracking-[-0.02em] transition-colors ${
                    isActive
                      ? "font-medium text-[var(--text-primary)]"
                      : "font-normal text-[var(--text-secondary)] hover:bg-[var(--bg-secondary-hover)] hover:text-[var(--text-primary)]"
                  } ${isCompact ? "justify-center" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      style={{
                        background:
                          "linear-gradient(90deg, var(--sidebar-active-from) 0%, var(--sidebar-active-to) 117%)",
                        borderColor: "var(--sidebar-active-border)",
                      }}
                      className="absolute inset-0 rounded-[10px] border shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 size-[19px] shrink-0 transition-colors ${
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--icon-secondary)] group-hover:text-[var(--text-primary)]"
                    }`}
                  />
                  {!isCompact && <span className="relative z-10 truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Others */}
        <div>
          {!isCompact && (
            <div className="mb-[8px] px-1 text-[12px] font-normal leading-[16px] tracking-[-0.02em] text-[var(--text-tertiary)]">
              Others
            </div>
          )}
          <nav className="flex flex-col gap-[4px]">
            {OTHERS_MENU.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  title={isCompact ? item.label : undefined}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(90deg, var(--sidebar-active-from) 0%, var(--sidebar-active-to) 117%)",
                          borderColor: "var(--sidebar-active-border)",
                        }
                      : undefined
                  }
                  className={`group flex w-full items-center gap-[8px] rounded-[10px] border p-[8px] text-[14px] leading-[20px] tracking-[-0.02em] transition-all ${
                    isActive
                      ? "font-medium text-[var(--text-primary)]"
                      : "border-transparent font-normal text-[var(--text-secondary)] hover:bg-[var(--bg-secondary-hover)] hover:text-[var(--text-primary)]"
                  } ${isCompact ? "justify-center" : ""}`}
                >
                  <Icon
                    className={`size-[19px] shrink-0 transition-colors ${
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--icon-secondary)] group-hover:text-[var(--text-primary)]"
                    }`}
                  />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Upgrade Overview Card */}
      {!isCompact ? (
        <div className="relative mt-4 overflow-hidden rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-[14px]">
          {/* Soft blue top-right radial glow matching Figma */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-6 -top-8 size-[120px] rounded-full bg-[#2475ed]/15 blur-2xl"
          />
          <div className="relative flex items-center gap-2.5">
            <div className="flex size-[32px] items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-xs">
              <Crown className="size-4 text-[var(--text-primary)]" />
            </div>
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {user.plan === "Free" ? "Upgrade Overview" : `${user.plan} Active`}
            </span>
          </div>

          <div className="relative mt-3 flex items-baseline gap-1 text-[13px]">
            <span className="font-semibold text-[var(--text-primary)]">7</span>
            <span className="text-[var(--text-tertiary)]">days left</span>
          </div>

          {/* 19 Segmented Pills with staggered entrance */}
          <div className="relative mt-2 flex items-center gap-[3px]">
            {Array.from({ length: 19 }).map((_, idx) => (
              <motion.span
                key={idx}
                initial={{ scaleY: 0.4, opacity: 0.3 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ delay: idx * 0.022, duration: 0.28 }}
                className={`h-[14px] flex-1 rounded-full ${
                  idx < 14
                    ? "bg-[#2475ed]"
                    : "bg-[#e5e5e5] dark:bg-[#27283a]"
                }`}
              />
            ))}
          </div>

          <p className="relative mt-2.5 text-[12px] leading-[16px] tracking-[-0.02em] text-[var(--text-tertiary)]">
            20 meetings remaining on your free plan.
          </p>

          <button
            type="button"
            onClick={() => setUpgradeModalOpen(true)}
            className="btn-dark-glow relative mt-3 flex h-[38px] w-full items-center justify-center rounded-[10px] text-[13px] font-medium transition-transform active:scale-[0.98]"
          >
            {user.plan === "Free" ? "Upgrade Now" : "Manage Plan"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setUpgradeModalOpen(true)}
          title="Upgrade Plan"
          className="mt-4 flex size-[40px] items-center justify-center self-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[#2475ed] hover:bg-[var(--primary-25)]"
        >
          <Crown className="size-4" />
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-[var(--border-disabled)] bg-[var(--bg-secondary)] p-[16px] transition-[width] duration-200 lg:block ${
          isCompact ? "w-[74px]" : "w-[268px]"
        }`}
      >
        {renderContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[272px] border-r border-[var(--border-disabled)] bg-[var(--bg-secondary)] p-[16px] shadow-2xl">
            {renderContent()}
          </aside>
        </div>
      )}
    </>
  );
}
