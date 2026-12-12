"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  Bot,
  Copy,
  CreditCard,
  FileText,
  Pencil,
  Plus,
  Sliders,
  User,
  Video,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { ToggleSwitch } from "@/components/ui/Badge";

type SettingsTab =
  | "general"
  | "meeting"
  | "notifications"
  | "templates"
  | "account"
  | "notetaker"
  | "billing";

export function SettingsView() {
  const { user, updateUser, meetingLanguage, setMeetingLanguage, setUpgradeModalOpen, pushToast } =
    useWorkspace();

  const [tab, setTab] = useState<SettingsTab>("general");
  const [workspaceName, setWorkspaceName] = useState(user.workspaceName);
  const [domains, setDomains] = useState(["content-noter.ai"]);
  const [newDomain, setNewDomain] = useState("");
  const [autoJoinAll, setAutoJoinAll] = useState(true);
  const [autoShareNotes, setAutoShareNotes] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySlack, setNotifySlack] = useState(false);

  const navGroups: {
    group: string;
    items: { id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[];
  }[] = [
    {
      group: "Workspace",
      items: [
        { id: "general", label: "General", icon: Sliders },
        { id: "meeting", label: "Meeting Settings", icon: Video },
        { id: "notifications", label: "Meeting Notification", icon: Bell },
        { id: "templates", label: "Templates", icon: FileText },
      ],
    },
    {
      group: "My Account",
      items: [
        { id: "account", label: "Account", icon: User },
        { id: "notetaker", label: "Notetaker", icon: Bot },
        { id: "billing", label: "Billing", icon: CreditCard },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto grid max-w-[1360px] gap-6 lg:grid-cols-12"
    >
      {/* Secondary Settings Menu (Figma 14325:110621) */}
      <aside className="space-y-5 rounded-[16px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-4 lg:col-span-3">
        {navGroups.map((grp) => (
          <div key={grp.group} className="space-y-1.5">
            <div className="px-2 text-[12px] text-[var(--text-tertiary)]">
              {grp.group}
            </div>
            {grp.items.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative flex w-full items-center gap-2.5 rounded-[10px] border border-transparent px-3 py-2 text-left text-[13px] transition-colors ${
                    active
                      ? "font-medium text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary-hover)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="settings-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      style={{
                        background:
                          "linear-gradient(90deg, var(--sidebar-active-from) 0%, var(--sidebar-active-to) 117%)",
                        borderColor: "var(--sidebar-active-border)",
                      }}
                      className="absolute inset-0 rounded-[10px] border"
                    />
                  )}
                  <Icon className="relative z-10 size-4" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </aside>

      {/* Main Settings Content */}
      <div className="rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 lg:col-span-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
        {tab === "general" && (
          <div className="space-y-6">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              General
            </h1>

            <div className="flex items-start justify-between border-b border-[var(--border-disabled)] pb-5">
              <div>
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  Workspace
                </h3>
                <p className="text-[12px] text-[var(--text-tertiary)]">
                  We suggest using your company or organization name.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateUser({ workspaceName });
                  pushToast("Workspace Updated", `Saved name: ${workspaceName}`);
                }}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] border border-[var(--border-secondary)] px-3 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
              >
                <Pencil className="size-3.5" />
                <span>Save</span>
              </button>
            </div>

            <div className="grid items-center gap-4 sm:grid-cols-3">
              <label className="text-[13px] font-medium text-[var(--text-primary)]">
                Workspace Name
              </label>
              <input
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="h-[42px] rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5 text-[14px] text-[var(--text-primary)] sm:col-span-2"
              />
            </div>

            <div className="grid items-center gap-4 border-b border-[var(--border-disabled)] pb-6 sm:grid-cols-3">
              <label className="text-[13px] font-medium text-[var(--text-primary)]">
                Company Logo
              </label>
              <div className="flex items-center gap-3 sm:col-span-2">
                <img src="/assets/logo.svg" alt="Logo" className="size-[38px]" />
                <button
                  type="button"
                  onClick={() => pushToast("Brand Logo Ready")}
                  className="rounded-[8px] bg-[var(--badge-blue-shade)] px-3 py-1.5 text-[12px] font-medium text-[#2475ed]"
                >
                  Upload
                </button>
                <button
                  type="button"
                  className="rounded-[8px] border border-[var(--border-secondary)] px-3 py-1.5 text-[12px] text-[var(--badge-red)]"
                >
                  Cancel
                </button>
              </div>
            </div>

            <div className="space-y-3 border-b border-[var(--border-disabled)] pb-6">
              <div>
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  Invite link
                </h3>
                <p className="text-[12px] text-[var(--text-tertiary)]">
                  Anyone with your company&apos;s email can join into a seat with the link
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value="https://notenest.ai/app/accept-invite?workspace_code=Lw6qWG"
                  className="h-[40px] flex-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-secondary)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      "https://notenest.ai/app/accept-invite?workspace_code=Lw6qWG"
                    );
                    pushToast("Invite Link Copied");
                  }}
                  className="flex size-[40px] items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  <Copy className="size-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  Team email domains
                </h3>
                <p className="text-[12px] text-[var(--text-tertiary)]">
                  Add domains that NoteNest.ai should use to identify team meetings.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {domains.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-1.5 text-[13px] text-[var(--text-primary)]"
                  >
                    <span>@ {d}</span>
                    <button
                      type="button"
                      onClick={() => setDomains((prev) => prev.filter((x) => x !== d))}
                    >
                      <X className="size-3.5 text-[var(--text-tertiary)]" />
                    </button>
                  </span>
                ))}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newDomain.trim()) return;
                    setDomains((prev) => [...prev, newDomain.trim()]);
                    setNewDomain("");
                  }}
                  className="flex items-center gap-1.5"
                >
                  <input
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    placeholder="company.com"
                    className="h-[34px] w-[150px] rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 text-[12px]"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-[34px] items-center gap-1 rounded-[8px] border border-[var(--border-secondary)] px-3 text-[12px] font-medium text-[var(--text-primary)]"
                  >
                    <Plus className="size-3.5" /> Add domain
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {tab === "meeting" && (
          <div className="space-y-5">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              Meeting Settings
            </h1>
            <div className="flex items-center justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Auto-join calendar meetings
                </div>
                <div className="text-[12px] text-[var(--text-tertiary)]">
                  Automatically dispatch NoteNest Notetaker to Zoom, Meet & Teams links.
                </div>
              </div>
              <ToggleSwitch
                checked={autoJoinAll}
                onChange={() => setAutoJoinAll((v) => !v)}
              />
            </div>
            <div className="flex items-center justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Auto-share notes with participants
                </div>
                <div className="text-[12px] text-[var(--text-tertiary)]">
                  Send summary and action items to attendees once processing finishes.
                </div>
              </div>
              <ToggleSwitch
                checked={autoShareNotes}
                onChange={() => setAutoShareNotes((v) => !v)}
              />
            </div>
          </div>
        )}

        {tab === "notifications" && (
          <div className="space-y-5">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              Meeting Notification Settings
            </h1>
            <div className="flex items-center justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Email summary digest
                </div>
                <div className="text-[12px] text-[var(--text-tertiary)]">
                  Receive a daily 8:00 AM summary of meetings and pending tasks.
                </div>
              </div>
              <ToggleSwitch
                checked={notifyEmail}
                onChange={() => setNotifyEmail((v) => !v)}
              />
            </div>
            <div className="flex items-center justify-between rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  Slack real-time alerts
                </div>
                <div className="text-[12px] text-[var(--text-tertiary)]">
                  Ping #product-sync whenever a Voice Agent or live transcript completes.
                </div>
              </div>
              <ToggleSwitch
                checked={notifySlack}
                onChange={() => setNotifySlack((v) => !v)}
              />
            </div>
          </div>
        )}

        {tab === "templates" && (
          <div className="space-y-4">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              Templates Settings
            </h1>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: "Daily Standup Template", desc: "Yesterday, Today, Blockers & Owners" },
                { name: "Client Review Notes", desc: "Purpose, Decisions, Next Steps & Risks" },
                { name: "Sales Discovery MEDDIC", desc: "Metrics, Economic Buyer, Pain & Timeline" },
                { name: "Product Feedback Clustering", desc: "Feature Requests, Bugs & Sentiment" },
              ].map((tpl) => (
                <div
                  key={tpl.name}
                  className="rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4"
                >
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {tpl.name}
                  </div>
                  <p className="mt-1 text-[12px] text-[var(--text-tertiary)]">
                    {tpl.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "account" && (
          <div className="space-y-4">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              Account Settings
            </h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                  Full Name
                </label>
                <input
                  value={user.name}
                  onChange={(e) => updateUser({ name: e.target.value })}
                  className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px]"
                />
              </div>
              <div>
                <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                  Email Address
                </label>
                <input
                  value={user.email}
                  onChange={(e) => updateUser({ email: e.target.value })}
                  className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px]"
                />
              </div>
            </div>
          </div>
        )}

        {tab === "notetaker" && (
          <div className="space-y-4">
            <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
              Notetaker Settings
            </h1>
            <div>
              <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                Default Transcription Language
              </label>
              <select
                value={meetingLanguage}
                onChange={(e) => setMeetingLanguage(e.target.value)}
                className="mt-1 h-[42px] w-full max-w-[320px] rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px]"
              >
                <option>English (Global)</option>
                <option>Spanish (ES)</option>
                <option>French (FR)</option>
                <option>German (DE)</option>
              </select>
            </div>
          </div>
        )}

        {tab === "billing" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
                Billing Settings
              </h1>
              <button
                type="button"
                onClick={() => setUpgradeModalOpen(true)}
                className="btn-primary-gradient h-[38px] rounded-[10px] px-4 text-[13px] font-medium"
              >
                Compare Plans
              </button>
            </div>
            <div className="rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-5">
              <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                Current Plan: {user.plan}
              </div>
              <p className="mt-1 text-[13px] text-[var(--text-tertiary)]">
                7 days remaining on trial • 20 meetings left this cycle.
              </p>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
