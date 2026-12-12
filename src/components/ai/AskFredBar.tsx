"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send, Sparkles, X, ArrowUpRight, Trash2 } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { ASK_FRED_PROMPTS } from "@/data/seedData";

const AI_EASE: [number, number, number, number] = [0.25, 0, 0.35, 1];

function StreamingMessageText({
  text,
  animate,
}: {
  text: string;
  animate: boolean;
}) {
  const [visibleChars, setVisibleChars] = useState(animate ? 0 : text.length);

  useEffect(() => {
    if (!animate) return;
    let frame = 0;
    const step = Math.max(2, Math.ceil(text.length / 45));
    const timer = setInterval(() => {
      frame += step;
      setVisibleChars(Math.min(text.length, frame));
      if (frame >= text.length) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [animate, text]);

  return (
    <span>
      {text.slice(0, visibleChars)}
      {animate && visibleChars < text.length && (
        <span className="ml-0.5 inline-block h-[13px] w-[2px] animate-pulse bg-[#2475ed] align-middle" />
      )}
    </span>
  );
}

export function AskFredBar() {
  const {
    aiPopoverOpen,
    setAiPopoverOpen,
    aiChatOpen,
    setAiChatOpen,
    aiMessages,
    sendAiPrompt,
    clearAiChat,
    openMeetingDetail,
  } = useWorkspace();

  const [inputValue, setInputValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setAiPopoverOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [setAiPopoverOpen]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [aiMessages, aiChatOpen]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) {
      setAiPopoverOpen(!aiPopoverOpen);
      return;
    }
    setRippleKey((k) => k + 1);
    sendAiPrompt(inputValue);
    setInputValue("");
  };

  return (
    <>
      {/* Persistent Floating Bar (Figma 14325:108019 + AI Motion 30210:988) */}
      <div
        ref={containerRef}
        className="pointer-events-none fixed bottom-[20px] left-1/2 z-40 flex w-full max-w-[442px] -translate-x-1/2 flex-col items-center px-3"
      >
        {/* Quick Prompts Popover (14325:107541) */}
        <AnimatePresence>
          {aiPopoverOpen && !aiChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.978, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.978, y: 8 }}
              transition={{ duration: 0.24, ease: AI_EASE }}
              className="pointer-events-auto mb-[10px] w-full overflow-hidden rounded-[16px] border border-[#5a6073]/80 bg-[#272f40]/95 p-[14px] text-white shadow-[0_20px_48px_rgba(5,6,15,0.45)] backdrop-blur-xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-[24px] items-center justify-center rounded-[6px] bg-[#5494f4] shadow-[inset_0_0_4px_2px_rgba(255,255,255,0.25)]">
                    <Sparkles className="size-3.5 text-white" />
                  </span>
                  <span className="text-[13px] font-medium tracking-[-0.02em] text-white">
                    Open Ask Fred Prompt
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAiPopoverOpen(false)}
                  className="rounded-md p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close Ask Fred prompts"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-[8px]">
                {ASK_FRED_PROMPTS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.04, ease: AI_EASE }}
                    whileHover={{ x: 2 }}
                    type="button"
                    onClick={() => sendAiPrompt(item.text)}
                    className="group flex w-full items-center gap-2.5 rounded-[10px] border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-[12px] font-normal text-white/90 transition hover:border-white/25 hover:bg-white/[0.1]"
                  >
                    <span
                      style={{ backgroundColor: item.color }}
                      className="flex size-[18px] shrink-0 items-center justify-center rounded-full shadow-xs"
                    >
                      <Sparkles className="size-2.5 text-white" />
                    </span>
                    <span className="truncate">{item.text}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ask AI Pill + Send Button */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: AI_EASE }}
          className="pointer-events-auto flex w-full items-center gap-[8px]"
        >
          <div className="relative flex-1">
            <div
              onClick={() => {
                if (!aiPopoverOpen && !aiChatOpen) setAiPopoverOpen(true);
              }}
              className="relative flex h-[48px] w-full items-center gap-[8px] overflow-hidden rounded-[12px] border border-[#5a6073] bg-[#202737] px-[12px] shadow-[0_12px_32px_rgba(5,6,15,0.35)]"
            >
              {/* Ambient radial corner glows from Figma */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-5 -left-4 size-[46px] rounded-full bg-[#2475ed]/50 blur-xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-5 size-[46px] rounded-full bg-[#5494f4]/40 blur-xl"
              />

              {/* Icon Badge */}
              <div className="relative flex size-[24px] shrink-0 items-center justify-center rounded-[6px] bg-[#5494f4] shadow-[inset_0px_0px_4px_2px_rgba(255,255,255,0.25)]">
                <Sparkles className="size-[14px] text-white" />
              </div>

              <input
                type="text"
                value={inputValue}
                onFocus={() => {
                  setFocused(true);
                  if (!aiChatOpen) setAiPopoverOpen(true);
                }}
                onBlur={() => setFocused(false)}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask anything from your meetings.."
                className="relative z-10 w-full bg-transparent text-[12px] font-normal leading-[16px] tracking-[-0.02em] text-white placeholder:text-white/75 focus:outline-none"
              />

              {/* Animated Typing Caret cue when focused & empty (Figma 30216:1173) */}
              {focused && inputValue.length === 0 && (
                <motion.span
                  aria-hidden
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="pointer-events-none absolute left-[44px] h-[15px] w-[1.5px] rounded-full bg-[#80b4ff]"
                />
              )}
            </div>

            {/* Specular Top & Bottom Gradient Highlights from Figma (14325:108031) */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[86px] -translate-x-[calc(50%+30px)] bg-gradient-to-r from-[#5a6073] via-[#a2a9b2] to-[#5a6073]" />
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[92px] -translate-x-1/2 bg-gradient-to-r from-[#5a6073] via-[#a2a9b2] to-[#5a6073]" />
          </div>

          <motion.button
            key={rippleKey}
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Send prompt to Ask Fred AI"
            className="relative flex size-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[#5a6073] bg-[#202737] text-white shadow-[0_12px_32px_rgba(5,6,15,0.35)] transition hover:border-[#80b4ff]"
          >
            {rippleKey > 0 && (
              <motion.span
                aria-hidden
                initial={{ scale: 0.55, opacity: 0.65 }}
                animate={{ scale: 1.45, opacity: 0 }}
                transition={{ duration: 0.45, ease: AI_EASE }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[#5494f4]/40"
              />
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-4 -left-4 size-[38px] rounded-full bg-[#2475ed]/50 blur-lg"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-4 -top-4 size-[38px] rounded-full bg-[#5494f4]/40 blur-lg"
            />
            <Send className="relative z-10 size-[18px] text-white" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[20px] -translate-x-1/2 bg-gradient-to-r from-[#5a6073] via-[#a2a9b2] to-[#5a6073]" />
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[17px] -translate-x-1/2 bg-gradient-to-r from-[#5a6073] via-[#a2a9b2] to-[#5a6073]" />
          </motion.button>
        </motion.form>
      </div>

      {/* Ask Fred Live Conversational Drawer */}
      <AnimatePresence>
        {aiChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: AI_EASE }}
            className="fixed bottom-[82px] left-1/2 z-50 flex max-h-[65vh] w-[calc(100%-24px)] max-w-[540px] -translate-x-1/2 flex-col overflow-hidden rounded-[18px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-secondary)] bg-[#131a29] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-[7px] bg-[#2475ed]">
                  <Sparkles className="size-4 text-white" />
                </span>
                <div>
                  <div className="text-[14px] font-semibold">Ask Fred • NoteNest AI</div>
                  <div className="text-[11px] text-white/65">
                    Grounded in your meetings, action items & deals
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {aiMessages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAiChat}
                    title="Clear conversation"
                    className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAiChatOpen(false)}
                  className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                  aria-label="Close AI chat"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div ref={chatScrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {aiMessages.length === 0 ? (
                <div className="space-y-2">
                  <p className="text-[13px] text-[var(--text-tertiary)]">
                    Choose a starter prompt or type a question below:
                  </p>
                  {ASK_FRED_PROMPTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => sendAiPrompt(p.text)}
                      className="flex w-full items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3 py-2 text-left text-[13px] text-[var(--text-primary)] hover:border-[#2475ed]/50"
                    >
                      <Sparkles className="size-3.5 shrink-0 text-[#2475ed]" />
                      <span>{p.text}</span>
                    </button>
                  ))}
                </div>
              ) : (
                aiMessages.map((msg, idx) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-line rounded-[12px] px-3.5 py-2.5 text-[13px] leading-[19px] ${
                        msg.role === "user"
                          ? "bg-[#2475ed] text-white"
                          : "border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                      }`}
                    >
                      <StreamingMessageText
                        text={msg.content}
                        animate={msg.role === "assistant" && idx === aiMessages.length - 1}
                      />
                    </div>
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {msg.citations.map((c) => (
                          <button
                            key={c.meetingId}
                            type="button"
                            onClick={() => {
                              setAiChatOpen(false);
                              openMeetingDetail(c.meetingId);
                            }}
                            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--badge-blue-border)] bg-[var(--badge-blue-shade)] px-2 py-0.5 text-[11px] font-medium text-[var(--badge-blue)] hover:opacity-85"
                          >
                            <span>Source: {c.title}</span>
                            <ArrowUpRight className="size-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {aiMessages.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-secondary)] bg-[var(--bg-primary)] px-4 py-2.5">
                {ASK_FRED_PROMPTS.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => sendAiPrompt(p.text)}
                    className="truncate rounded-full border border-[var(--border-secondary)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[#2475ed]/50 hover:text-[#2475ed]"
                  >
                    {p.text}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
