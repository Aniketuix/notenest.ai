"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Link2,
  MessageSquare,
  Plus,
  Radio,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { ToggleSwitch } from "@/components/ui/Badge";

export function VoiceAgentsView() {
  const {
    voiceAgents,
    toggleVoiceAgent,
    setupVoiceAgent,
    createCustomVoiceAgent,
    pushToast,
  } = useWorkspace();

  const [tab, setTab] = useState<"discover" | "my">("discover");
  const [mySubTab, setMySubTab] = useState<"active" | "all">("active");
  const [query, setQuery] = useState("");
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Custom Agent Wizard State
  const [agentName, setAgentName] = useState("");
  const [agentDesc, setAgentDesc] = useState("");
  const [agentCategory, setAgentCategory] = useState("Product");
  const [voiceModel, setVoiceModel] = useState("Nova-2 Conversational");
  const [greeting, setGreeting] = useState(
    "Hi! I am your NoteNest Voice Agent. How can I help today?"
  );

  const discoverList = voiceAgents.slice(0, 9);
  const myList = voiceAgents.filter((a) => {
    if (!a.installed) return false;
    if (mySubTab === "active" && !a.active) return false;
    if (query.trim() && !a.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    createCustomVoiceAgent({
      name: agentName.trim() || "Custom Workflow Agent",
      description:
        agentDesc.trim() || "Automates conversational workflows and structured notes.",
      category: agentCategory,
      iconBg: "#2475ed",
      glowColor: "rgba(36, 117, 237, 0.14)",
      active: true,
      installed: true,
      voiceModel,
      language: "English (Global)",
      greeting,
    });
    setWizardOpen(false);
    setWizardStep(1);
    setAgentName("");
    setAgentDesc("");
    setTab("my");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1400px] space-y-5"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[4px]">
          <button
            type="button"
            onClick={() => setTab("discover")}
            className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
              tab === "discover"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Discover
          </button>
          <button
            type="button"
            onClick={() => setTab("my")}
            className={`rounded-[7px] px-4 py-1.5 text-[13px] font-medium transition ${
              tab === "my"
                ? "bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xs"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            My Voice Agents
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {tab === "my" && (
            <div className="flex h-[40px] w-[210px] items-center gap-2 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3">
              <Search className="size-4 text-[var(--text-tertiary)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search agents..."
                className="w-full bg-transparent text-[13px] text-[var(--text-primary)] focus:outline-none"
              />
            </div>
          )}
          <button
            type="button"
            onClick={() => pushToast("Feedback Logged", "Thanks for sharing your Voice Agent idea.")}
            className="inline-flex h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary-hover)]"
          >
            <MessageSquare className="size-4 text-[var(--text-tertiary)]" />
            <span>Share Feedback</span>
          </button>

          {tab === "discover" && (
            <button
              type="button"
              onClick={() => {
                setWizardStep(1);
                setWizardOpen(true);
              }}
              className="btn-primary-gradient inline-flex h-[40px] items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium"
            >
              <Plus className="size-4" />
              <span>New Custom Agent</span>
            </button>
          )}
        </div>
      </div>

      {tab === "discover" ? (
        <div className="space-y-4">
          <h2 className="text-[18px] font-medium text-[var(--text-primary)]">
            Set up your voice agent in 2 minutes
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {discoverList.map((agent, idx) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#2475ed]/40"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div
                  aria-hidden
                  style={{ backgroundColor: agent.glowColor }}
                  className="pointer-events-none absolute -right-8 -top-8 size-[140px] rounded-full blur-2xl"
                />
                <div className="relative">
                  <div
                    style={{ backgroundColor: agent.iconBg }}
                    className="flex size-[44px] items-center justify-center rounded-[12px] text-white shadow-sm"
                  >
                    <Radio className="size-5" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[var(--text-primary)]">
                    {agent.name}
                  </h3>
                  <p className="mt-1.5 min-h-[38px] text-[13px] leading-[18px] text-[var(--text-tertiary)]">
                    {agent.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setupVoiceAgent(agent.id);
                    setTab("my");
                  }}
                  className="relative mt-4 flex h-[40px] w-full items-center justify-center rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] transition hover:border-[#2475ed]/50 hover:text-[#2475ed]"
                >
                  {agent.installed ? "Configured ✓" : "Set-Up"}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Sub-tabs (Active Voice Agents | All my voice agents) */}
          <div className="flex items-center gap-6 border-b border-[var(--border-secondary)]">
            <button
              type="button"
              onClick={() => setMySubTab("active")}
              className={`border-b-2 pb-2.5 text-[14px] font-medium transition ${
                mySubTab === "active"
                  ? "border-[#2475ed] text-[#2475ed]"
                  : "border-transparent text-[var(--text-tertiary)]"
              }`}
            >
              Active Voice Agents
            </button>
            <button
              type="button"
              onClick={() => setMySubTab("all")}
              className={`border-b-2 pb-2.5 text-[14px] font-medium transition ${
                mySubTab === "all"
                  ? "border-[#2475ed] text-[#2475ed]"
                  : "border-transparent text-[var(--text-tertiary)]"
              }`}
            >
              All my voice agents
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {myList.map((agent, idx) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#2475ed]/40"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div
                  aria-hidden
                  style={{ backgroundColor: agent.glowColor }}
                  className="pointer-events-none absolute -right-8 -top-8 size-[140px] rounded-full blur-2xl"
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div
                      style={{ backgroundColor: agent.iconBg }}
                      className="flex size-[44px] items-center justify-center rounded-[12px] text-white shadow-sm"
                    >
                      <Radio className="size-5" />
                    </div>
                    <ToggleSwitch
                      checked={agent.active}
                      onChange={() => toggleVoiceAgent(agent.id)}
                      label={`Toggle ${agent.name}`}
                    />
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[var(--text-primary)]">
                    {agent.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[18px] text-[var(--text-tertiary)]">
                    {agent.description}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-[var(--text-tertiary)]">
                    <span>{agent.callsHandled} calls</span>
                    <span>•</span>
                    <span>{agent.avgCsat} CSAT</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `https://notenest.ai/agent/${agent.id}`
                    );
                    pushToast("Agent Link Copied", `Share ${agent.name} interview link.`);
                  }}
                  className="relative mt-4 flex h-[38px] w-full items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] hover:border-[#2475ed]/50"
                >
                  <Link2 className="size-3.5" />
                  <span>Copy Link</span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 3-Step Custom Voice Agent Wizard Modal (Setup -> Settings -> Create) */}
      <AnimatePresence>
        {wizardOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-[540px] rounded-[22px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#2475ed]/15 text-[#2475ed]">
                    <Sparkles className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      Add New Custom Agent
                    </h3>
                    <p className="text-[12px] text-[var(--text-tertiary)]">
                      Step {wizardStep} of 3 •{" "}
                      {wizardStep === 1 ? "Setup" : wizardStep === 2 ? "Settings" : "Create"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWizardOpen(false)}
                  className="rounded-lg p-1.5 text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)]"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Stepper */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-colors ${
                      step <= wizardStep ? "bg-[#2475ed]" : "bg-[var(--border-secondary)]"
                    }`}
                  />
                ))}
              </div>

              <form onSubmit={handleCreateAgent} className="mt-5 space-y-4">
                {wizardStep === 1 && (
                  <>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Agent Name
                      </label>
                      <input
                        required
                        value={agentName}
                        onChange={(e) => setAgentName(e.target.value)}
                        placeholder="e.g., Enterprise Security Screener"
                        className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Purpose & Instructions
                      </label>
                      <textarea
                        rows={3}
                        value={agentDesc}
                        onChange={(e) => setAgentDesc(e.target.value)}
                        placeholder="Describe how this agent conducts calls and extracts insights..."
                        className="mt-1 w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3 text-[13px] text-[var(--text-primary)]"
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Category
                      </label>
                      <select
                        value={agentCategory}
                        onChange={(e) => setAgentCategory(e.target.value)}
                        className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                      >
                        <option>Product</option>
                        <option>Sales</option>
                        <option>Support</option>
                        <option>Recruiting</option>
                      </select>
                    </div>
                  </>
                )}

                {wizardStep === 2 && (
                  <>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Voice Persona Model
                      </label>
                      <select
                        value={voiceModel}
                        onChange={(e) => setVoiceModel(e.target.value)}
                        className="mt-1 h-[40px] w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 text-[13px] text-[var(--text-primary)]"
                      >
                        <option>Nova-2 Conversational</option>
                        <option>Aura Warm Pro</option>
                        <option>Echo Crisp</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--text-secondary)]">
                        Opening Greeting Script
                      </label>
                      <textarea
                        rows={3}
                        value={greeting}
                        onChange={(e) => setGreeting(e.target.value)}
                        className="mt-1 w-full rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-3 text-[13px] text-[var(--text-primary)]"
                      />
                    </div>
                  </>
                )}

                {wizardStep === 3 && (
                  <div className="rounded-[14px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] p-4">
                    <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]">
                      <Check className="size-4 text-[#46a983]" />
                      <span>Ready to Deploy: {agentName || "Custom Workflow Agent"}</span>
                    </div>
                    <p className="mt-1.5 text-[12px] text-[var(--text-tertiary)]">
                      Category: {agentCategory} • Voice: {voiceModel}
                    </p>
                    <p className="mt-2 rounded-[8px] bg-[var(--bg-secondary)] p-2.5 text-[12px] italic text-[var(--text-secondary)]">
                      &ldquo;{greeting}&rdquo;
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      wizardStep > 1
                        ? setWizardStep((s) => (s - 1) as 1 | 2)
                        : setWizardOpen(false)
                    }
                    className="h-[38px] rounded-[10px] border border-[var(--border-secondary)] px-4 text-[13px] font-medium text-[var(--text-primary)]"
                  >
                    {wizardStep > 1 ? "Back" : "Cancel"}
                  </button>

                  {wizardStep < 3 ? (
                    <button
                      type="button"
                      onClick={() => setWizardStep((s) => (s + 1) as 2 | 3)}
                      className="btn-primary-gradient h-[38px] rounded-[10px] px-5 text-[13px] font-medium"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn-primary-gradient h-[38px] rounded-[10px] px-5 text-[13px] font-medium"
                    >
                      Create & Activate Agent
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
