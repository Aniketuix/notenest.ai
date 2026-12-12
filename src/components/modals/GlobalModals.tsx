"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronLeft,
  Copy,
  Search,
  Sparkles,
  UserPlus,
  Video,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export function GlobalModals() {
  const {
    upgradeModalOpen,
    setUpgradeModalOpen,
    inviteModalOpen,
    setInviteModalOpen,
    searchModalOpen,
    setSearchModalOpen,
    user,
    updateUser,
    meetings,
    deals,
    voiceAgents,
    stories,
    openMeetingDetail,
    setActiveNav,
    pushToast,
    toasts,
    dismissToast,
  } = useWorkspace();

  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Editor");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMeetings = meetings.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDeals = deals.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* 1. Upgrade Plan Modal (Figma 14339:54800) */}
      <AnimatePresence>
        {upgradeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              className="relative max-h-[92vh] w-full max-w-[1040px] overflow-y-auto rounded-[24px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-secondary)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setUpgradeModalOpen(false)}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--text-primary)]"
                >
                  <span className="flex size-8 items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)]">
                    <ChevronLeft className="size-4" />
                  </span>
                  <span>Upgrade Plan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUpgradeModalOpen(false)}
                  className="flex size-8 items-center justify-center rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  aria-label="Close upgrade modal"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="px-6 py-8">
                <div className="text-center">
                  <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    You are on the {user.plan.toLowerCase()} plan
                  </h2>
                  <p className="mt-1 text-[14px] text-[var(--text-tertiary)]">
                    Upgrade your workspace to unlock unlimited AI coaching, CRM rules, and storage.
                  </p>

                  {/* Monthly / Annual Toggle */}
                  <div className="mt-5 inline-flex items-center gap-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-1">
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium transition ${
                        billingCycle === "monthly"
                          ? "bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("annual")}
                      className={`inline-flex items-center gap-1.5 rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium transition ${
                        billingCycle === "annual"
                          ? "bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      <span>Annual</span>
                      <span className="rounded bg-[var(--badge-blue-shade)] px-1.5 py-0.5 text-[10px] font-semibold text-[#2475ed]">
                        40% OFF
                      </span>
                    </button>
                  </div>
                </div>

                <div className="mt-7 grid gap-5 md:grid-cols-3">
                  {/* Free Tier */}
                  <div className="relative overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6">
                    <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-[#b651f5]/15 blur-2xl" />
                    <div className="relative">
                      <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">Free</h3>
                      <p className="mt-0.5 text-[12px] text-[var(--text-tertiary)]">
                        For individuals starting with Noter.ai
                      </p>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="text-[36px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                          $0
                        </span>
                        <span className="text-[13px] text-[var(--text-tertiary)]">/month</span>
                      </div>
                      <p className="text-[12px] text-[var(--text-tertiary)]">Free for everyone</p>
                      <button
                        type="button"
                        onClick={() => {
                          setUpgradeModalOpen(false);
                          setInviteModalOpen(true);
                        }}
                        className="btn-dark-glow mt-4 flex h-[40px] w-full items-center justify-center rounded-[10px] text-[13px] font-medium"
                      >
                        Invite Your Team
                      </button>

                      <div className="mt-5 text-[12px] font-semibold text-[var(--text-primary)]">
                        Features
                      </div>
                      <ul className="mt-2.5 space-y-2 text-[12px] text-[var(--text-secondary)]">
                        {[
                          "Unlimited meetings",
                          "1 Notetaker seat",
                          "Basic AI notes",
                          "Unlimited Viewer seats",
                          "Collaborative workspace",
                          "Unlimited transcription",
                          "Limited AI summaries",
                          "Real-time notes & live transcriptions",
                        ].map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="size-3.5 text-[var(--text-tertiary)]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Business Tier */}
                  <div className="relative overflow-hidden rounded-[18px] border border-[#2475ed]/35 bg-[var(--bg-secondary)] p-6 shadow-[0_8px_30px_rgba(36,117,237,0.08)]">
                    <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-52 -translate-x-1/2 rounded-full bg-[#2475ed]/18 blur-2xl" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                          Business
                        </h3>
                        <span className="rounded-full border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          Most Popular
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] text-[var(--text-tertiary)]">
                        Manage your fast growing team or business
                      </p>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="text-[36px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                          ${billingCycle === "monthly" ? 29 : 17}
                        </span>
                        <span className="text-[13px] text-[var(--text-tertiary)]">/month</span>
                      </div>
                      <p className="text-[12px] text-[var(--text-tertiary)]">
                        Per seat/month billed {billingCycle}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          updateUser({ plan: "Business" });
                          setUpgradeModalOpen(false);
                          pushToast("Upgraded to Business", "Unlimited AI summaries & Coaching unlocked.");
                        }}
                        className="btn-primary-gradient mt-4 flex h-[40px] w-full items-center justify-center rounded-[10px] text-[13px] font-medium"
                      >
                        {user.plan === "Business" ? "Current Plan" : "Upgrade"}
                      </button>

                      <div className="mt-5 text-[12px] font-semibold text-[var(--text-primary)]">
                        Everything in Pro, plus
                      </div>
                      <ul className="mt-2.5 space-y-2 text-[12px] text-[var(--text-secondary)]">
                        {[
                          "Unlimited transcription",
                          "Unlimited AI summaries",
                          "Unlimited storage",
                          "Capture meeting video",
                          "Conversation intelligence",
                          "Unlimited public & private channels",
                          "AI Coaching",
                          "Deal status dashboard",
                        ].map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="size-3.5 text-[#2475ed]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Enterprise Tier */}
                  <div className="relative overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6">
                    <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-[#43a2ec]/15 blur-2xl" />
                    <div className="relative">
                      <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                        Enterprise
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[var(--text-tertiary)]">
                        For advanced security, control & support
                      </p>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="text-[36px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                          ${billingCycle === "monthly" ? 39 : 24}
                        </span>
                        <span className="text-[13px] text-[var(--text-tertiary)]">/month</span>
                      </div>
                      <p className="text-[12px] text-[var(--text-tertiary)]">
                        Per seat/month billed {billingCycle}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          updateUser({ plan: "Enterprise" });
                          setUpgradeModalOpen(false);
                          pushToast("Upgraded to Enterprise", "Rules engine & custom data retention enabled.");
                        }}
                        className="btn-primary-gradient mt-4 flex h-[40px] w-full items-center justify-center rounded-[10px] text-[13px] font-medium"
                      >
                        {user.plan === "Enterprise" ? "Current Plan" : "Upgrade"}
                      </button>

                      <div className="mt-5 text-[12px] font-semibold text-[var(--text-primary)]">
                        Everything in Business, plus
                      </div>
                      <ul className="mt-2.5 space-y-2 text-[12px] text-[var(--text-secondary)]">
                        {[
                          "Unlimited transcription",
                          "Unlimited AI summaries",
                          "Unlimited storage",
                          "Rules engine",
                          "Super admin role",
                          "Custom data retention",
                          "AI Coaching",
                          "Transcript + Summary only mode",
                        ].map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="size-3.5 text-[#2475ed]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Invite Modal */}
      <AnimatePresence>
        {inviteModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-[440px] rounded-[20px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-[10px] bg-[var(--primary-25)] text-[#2475ed] dark:bg-[#2475ed]/20">
                    <UserPlus className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      Invite Teammates
                    </h3>
                    <p className="text-[12px] text-[var(--text-tertiary)]">
                      Share {user.workspaceName} meetings & AI notes
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(false)}
                  className="rounded-lg p-1.5 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!inviteEmail.trim()) return;
                  pushToast("Invitation Sent", `Invited ${inviteEmail} as ${inviteRole}.`);
                  setInviteEmail("");
                  setInviteModalOpen(false);
                }}
                className="mt-5 space-y-3"
              >
                <div>
                  <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Work Email
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      type="email"
                      required
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="colleague@company.com"
                      className="h-[40px] flex-1 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)] focus:border-[#2475ed] focus:outline-none"
                    />
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value)}
                      className="h-[40px] rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 text-[13px] text-[var(--text-primary)]"
                    >
                      <option>Editor</option>
                      <option>Viewer</option>
                      <option>Admin</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary-gradient flex h-[40px] w-full items-center justify-center rounded-[10px] text-[13px] font-medium"
                >
                  Send Workspace Invite
                </button>
              </form>

              <div className="mt-4 border-t border-[var(--border-secondary)] pt-4">
                <div className="text-[12px] font-medium text-[var(--text-secondary)]">
                  Or copy invite link
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    readOnly
                    value="https://notenest.ai/accept-invite?workspace_code=Lw6qWG"
                    className="h-[36px] flex-1 truncate rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-2.5 text-[12px] text-[var(--text-tertiary)]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        "https://notenest.ai/accept-invite?workspace_code=Lw6qWG"
                      );
                      pushToast("Invite Link Copied");
                    }}
                    className="flex h-[36px] items-center gap-1 rounded-[8px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
                  >
                    <Copy className="size-3.5" />
                    <span>Copy</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Global Search Command Modal (Cmd+F) */}
      <AnimatePresence>
        {searchModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
            onClick={() => setSearchModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[580px] overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-secondary)] px-4 py-3">
                <Search className="size-4 text-[var(--text-tertiary)]" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search meetings, deals, voice agents, or stories..."
                  className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  className="rounded px-1.5 py-0.5 text-[11px] text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-[380px] space-y-4 overflow-y-auto p-4">
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Meetings ({filteredMeetings.length})
                  </div>
                  <div className="space-y-1">
                    {filteredMeetings.slice(0, 4).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSearchModalOpen(false);
                          openMeetingDetail(m.id);
                        }}
                        className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left hover:bg-[var(--bg-secondary-hover)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Video className="size-4 text-[#2475ed]" />
                          <div>
                            <div className="text-[13px] font-medium text-[var(--text-primary)]">
                              {m.title}
                            </div>
                            <div className="text-[11px] text-[var(--text-tertiary)]">
                              {m.owner} • {m.team}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] text-[var(--text-tertiary)]">
                          {m.durationLabel}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {filteredDeals.length > 0 && (
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Deals ({filteredDeals.length})
                    </div>
                    <div className="space-y-1">
                      {filteredDeals.slice(0, 3).map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setSearchModalOpen(false);
                            setActiveNav("deals");
                          }}
                          className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left hover:bg-[var(--bg-secondary-hover)]"
                        >
                          <span className="text-[13px] font-medium text-[var(--text-primary)]">
                            {d.name}
                          </span>
                          <span className="text-[12px] font-semibold text-[#2475ed]">
                            ${d.amount.toLocaleString()}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-2 text-[12px] text-[var(--text-tertiary)]">
                  <span>
                    Quick jump: {voiceAgents.length} Voice Agents • {stories.length} Stories
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchModalOpen(false);
                      setActiveNav("voice-agents");
                    }}
                    className="font-medium text-[#2475ed] hover:underline"
                  >
                    Explore Voice Agents
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Toast Notifications */}
      <div className="pointer-events-none fixed bottom-20 right-4 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20 }}
              className="pointer-events-auto flex min-w-[260px] max-w-[340px] items-start justify-between gap-3 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 py-2.5 shadow-xl"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#2475ed]/15 text-[#2475ed]">
                  <Sparkles className="size-3" />
                </span>
                <div>
                  <div className="text-[13px] font-medium text-[var(--text-primary)]">{t.title}</div>
                  {t.description && (
                    <div className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                      {t.description}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
