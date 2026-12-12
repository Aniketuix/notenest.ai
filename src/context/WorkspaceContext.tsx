"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import {
  AuthModalMode,
  CoachingCriterion,
  DealItem,
  IntegrationItem,
  Meeting,
  NavSection,
  NotificationItem,
  PlaylistItem,
  StoryItem,
  ThemeMode,
  TranscriptLine,
  UpcomingMeeting,
  VoiceAgentItem,
} from "@/types/notenest";
import {
  INITIAL_COACHING_CRITERIA,
  INITIAL_DEALS,
  INITIAL_INTEGRATIONS,
  INITIAL_MEETINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PLAYLISTS,
  INITIAL_STORIES,
  INITIAL_UPCOMING_MEETINGS,
  INITIAL_VOICE_AGENTS,
} from "@/data/seedData";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

export interface AskAIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { meetingId: string; title: string }[];
  createdAt: string;
}

interface WorkspaceContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  activeNav: NavSection;
  setActiveNav: (nav: NavSection) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  selectedMeetingId: string | null;
  openMeetingDetail: (id: string) => void;
  closeMeetingDetail: () => void;

  // Live Recording State
  liveSession: {
    active: boolean;
    title: string;
    meetingUrl: string;
    template: string;
  } | null;
  startLiveRecording: (title: string, meetingUrl?: string, template?: string) => void;
  stopLiveRecording: (capturedLines: TranscriptLine[]) => void;

  // Modals & Overlays
  upgradeModalOpen: boolean;
  setUpgradeModalOpen: (open: boolean) => void;
  inviteModalOpen: boolean;
  setInviteModalOpen: (open: boolean) => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  isAuthenticated: boolean;
  isEnteringWorkspace: boolean;
  authModal: AuthModalMode;
  setAuthModal: (mode: AuthModalMode) => void;
  completeAuthentication: (opts: { name: string; email: string; remember?: boolean }) => void;
  logout: () => void;
  assistantDrawerOpen: boolean;
  setAssistantDrawerOpen: (open: boolean) => void;

  // Ask Fred AI
  aiPopoverOpen: boolean;
  setAiPopoverOpen: (open: boolean) => void;
  aiChatOpen: boolean;
  setAiChatOpen: (open: boolean) => void;
  aiMessages: AskAIChatMessage[];
  sendAiPrompt: (prompt: string) => void;
  clearAiChat: () => void;

  // Workspace Data & Mutations
  user: { name: string; email: string; workspaceName: string; plan: "Free" | "Business" | "Enterprise" };
  updateUser: (patch: Partial<{ name: string; email: string; workspaceName: string; plan: "Free" | "Business" | "Enterprise" }>) => void;
  meetingLanguage: string;
  setMeetingLanguage: (lang: string) => void;

  meetings: Meeting[];
  toggleActionItem: (meetingId: string, actionId: string) => void;
  addMeetingComment: (meetingId: string, text: string, timestamp?: string) => void;
  addMeetingTag: (meetingId: string, tag: string) => void;

  upcomingMeetings: UpcomingMeeting[];
  toggleUpcomingAutoRecord: (id: string) => void;
  updateUpcomingField: (id: string, patch: Partial<UpcomingMeeting>) => void;
  addUpcomingMeeting: (title: string, timeRange: string) => void;

  playlists: PlaylistItem[];
  createPlaylist: (title: string, description: string, meetingIds: string[]) => void;

  stories: StoryItem[];
  createStory: (name: string, meetingTitle: string, quote: string) => void;
  addStorySection: (storyId: string, title: string, meetingTitle: string, quote: string) => void;

  voiceAgents: VoiceAgentItem[];
  toggleVoiceAgent: (id: string) => void;
  setupVoiceAgent: (id: string) => void;
  createCustomVoiceAgent: (agent: Omit<VoiceAgentItem, "id" | "callsHandled" | "avgCsat">) => void;

  coachingCriteria: CoachingCriterion[];
  updateCoachingScore: (id: string, score: number) => void;

  deals: DealItem[];
  updateDealStage: (id: string, stage: DealItem["stage"]) => void;

  integrations: IntegrationItem[];
  toggleIntegration: (id: string) => void;

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;

  toasts: ToastMessage[];
  pushToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

const STORAGE_KEY = "notenest-workspace-v1";

export const NAV_ROUTES: Record<NavSection, string> = {
  overview: "/dashboard",
  meetings: "/meetings",
  calendar: "/calendar",
  analytics: "/analytics",
  playlists: "/playlists",
  stories: "/stories",
  "voice-agents": "/voice-agents",
  coaching: "/coaching",
  deals: "/deals",
  settings: "/settings",
  integrations: "/integrations",
  support: "/support",
};

function navFromPath(pathname: string): NavSection | null {
  if (pathname.startsWith("/dashboard")) return "overview";
  if (pathname.startsWith("/meetings")) return "meetings";
  if (pathname.startsWith("/calendar")) return "calendar";
  if (pathname.startsWith("/analytics")) return "analytics";
  if (pathname.startsWith("/playlists")) return "playlists";
  if (pathname.startsWith("/stories")) return "stories";
  if (pathname.startsWith("/voice-agents")) return "voice-agents";
  if (pathname.startsWith("/coaching")) return "coaching";
  if (pathname.startsWith("/deals")) return "deals";
  if (pathname.startsWith("/settings")) return "settings";
  if (pathname.startsWith("/integrations")) return "integrations";
  if (pathname.startsWith("/support")) return "support";
  return null;
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [navState, setNavState] = useState<NavSection>("overview");
  const activeNav = navFromPath(pathname) || navState;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);

  const [liveSession, setLiveSession] = useState<{
    active: boolean;
    title: string;
    meetingUrl: string;
    template: string;
  } | null>(null);

  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEnteringWorkspace, setIsEnteringWorkspace] = useState(false);
  const [authModal, setAuthModal] = useState<AuthModalMode>("signin");
  const [assistantDrawerOpen, setAssistantDrawerOpen] = useState(false);

  const [aiPopoverOpen, setAiPopoverOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState<AskAIChatMessage[]>([]);

  const [user, setUser] = useState<{
    name: string;
    email: string;
    workspaceName: string;
    plan: "Free" | "Business" | "Enterprise";
  }>({
    name: "Tahsan",
    email: "tahsan@notenest.ai",
    workspaceName: "Noter.ai",
    plan: "Free",
  });
  const [meetingLanguage, setMeetingLanguage] = useState("English (Global)");

  const [meetings, setMeetings] = useState<Meeting[]>(INITIAL_MEETINGS);
  const [upcomingMeetings, setUpcomingMeetings] = useState<UpcomingMeeting[]>(INITIAL_UPCOMING_MEETINGS);
  const [playlists, setPlaylists] = useState<PlaylistItem[]>(INITIAL_PLAYLISTS);
  const [stories, setStories] = useState<StoryItem[]>(INITIAL_STORIES);
  const [voiceAgents, setVoiceAgents] = useState<VoiceAgentItem[]>(INITIAL_VOICE_AGENTS);
  const [coachingCriteria, setCoachingCriteria] = useState<CoachingCriterion[]>(INITIAL_COACHING_CRITERIA);
  const [deals, setDeals] = useState<DealItem[]>(INITIAL_DEALS);
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(INITIAL_INTEGRATIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Hydrate theme & persisted state safely on client
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.theme === "dark" || parsed.theme === "light") {
            setThemeState(parsed.theme);
          }
          if (Array.isArray(parsed.playlists)) setPlaylists(parsed.playlists);
          if (parsed.user) setUser(parsed.user);
          if (parsed.meetingLanguage) setMeetingLanguage(parsed.meetingLanguage);
          if (parsed.rememberSession) {
            setIsAuthenticated(true);
            setAuthModal(null);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...existing, theme, playlists, user, meetingLanguage })
      );
    } catch {
      // Ignore storage errors
    }
  }, [theme, playlists, user, meetingLanguage]);

  // Global Cmd+F / Cmd+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const pushToast = (title: string, description?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setTheme = (t: ThemeMode) => setThemeState(t);
  const toggleTheme = () => setThemeState((prev) => (prev === "light" ? "dark" : "light"));

  const setActiveNav = (nav: NavSection) => {
    setNavState(nav);
    const target = NAV_ROUTES[nav];
    if (target && pathname !== target) {
      router.push(target);
    }
  };

  const completeAuthentication = ({
    name,
    email,
    remember = false,
  }: {
    name: string;
    email: string;
    remember?: boolean;
  }) => {
    setUser((prev) => ({ ...prev, name, email }));
    setIsEnteringWorkspace(true);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...saved, rememberSession: remember })
      );
    } catch {
      // Ignore storage errors
    }
    setTimeout(() => {
      setIsAuthenticated(true);
      setAuthModal(null);
      setNavState("overview");
      router.push("/dashboard");
      setTimeout(() => {
        setIsEnteringWorkspace(false);
      }, 360);
    }, 480);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setSelectedMeetingId(null);
    setLiveSession(null);
    setAuthModal("signin");
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...saved, rememberSession: false })
      );
    } catch {
      // Ignore storage errors
    }
    pushToast("Signed Out", "Returned to Sign In screen.");
    router.push("/signin");
  };

  const openMeetingDetail = (id: string) => {
    setSelectedMeetingId(id);
    router.push(`/meetings/${id}`);
  };

  const closeMeetingDetail = () => {
    setSelectedMeetingId(null);
    if (pathname.startsWith("/meetings/")) {
      router.push("/meetings");
    }
  };

  const startLiveRecording = (title: string, meetingUrl = "https://meet.google.com/ibb-vwcf-nep", template = "Select Template") => {
    setSelectedMeetingId(null);
    setActiveNav("calendar");
    setLiveSession({ active: true, title, meetingUrl, template });
    pushToast("Notetaker Joined Meeting", `Live recording & transcription started for "${title}".`);
  };

  const stopLiveRecording = (capturedLines: TranscriptLine[]) => {
    if (!liveSession) return;
    const newId = `meeting-${Date.now()}`;
    const newMeeting: Meeting = {
      id: newId,
      title: liveSession.title || "Live Recorded Meeting",
      dateGroup: "Today, May 16",
      timeRange: "Just now • Live Capture",
      owner: user.name,
      ownerAvatar: "/assets/avatars/user-main.png",
      team: "Product Team",
      participantsCount: Math.max(2, new Set(capturedLines.map((l) => l.speaker)).size),
      badgeColor: "blue",
      thumbnail: "/assets/avatars/meeting-1.png",
      isMine: true,
      sharedWithMe: false,
      tags: ["Live Capture", "AI Summary"],
      views: 1,
      durationSec: Math.max(45, capturedLines.length * 18),
      durationLabel: `${Math.floor(Math.max(45, capturedLines.length * 18) / 60)}:${String(
        Math.max(45, capturedLines.length * 18) % 60
      ).padStart(2, "0")}`,
      purpose: `Automated live capture from ${liveSession.meetingUrl} with speaker-attributed AI notes.`,
      chapters: [
        {
          id: `${newId}-c1`,
          title: "1. Problem & Goal Alignment",
          duration: "42s",
          startSec: 0,
          summary: "Team outlined problem statements and brainstorming rules.",
        },
        {
          id: `${newId}-c2`,
          title: "2. Onboarding & Interactive Walkthrough",
          duration: "48s",
          startSec: 42,
          summary: "Prioritized interactive hands-on walkthroughs over static tutorials.",
        },
      ],
      outcomes: [
        {
          id: `${newId}-o1`,
          text: "Agreed to replace lengthy tutorial screens with an interactive walkthrough",
          timestamp: "0:24",
          startSec: 24,
        },
        {
          id: `${newId}-o2`,
          text: "Used rapid ideation to cluster team ideas into Q2 roadmap items",
          timestamp: "0:48",
          startSec: 48,
        },
      ],
      actionItems: [
        {
          id: `${newId}-a1`,
          assignee: user.name,
          assigneeAvatar: "/assets/avatars/user-main.png",
          text: "Share interactive onboarding prototype link with Design Team",
          timestamp: "0:52",
          completed: false,
        },
      ],
      transcript: capturedLines,
      speakerTracks: [
        {
          name: "James",
          percentage: 52,
          duration: "32s",
          segments: [{ start: 0, width: 52 }],
        },
        {
          name: "Malala",
          percentage: 48,
          duration: "29s",
          segments: [{ start: 52, width: 48 }],
        },
      ],
      comments: [],
    };
    setMeetings((prev) => [newMeeting, ...prev]);
    setLiveSession(null);
    setSelectedMeetingId(newId);
    pushToast("Recording Saved", "AI Summary, Chapters & Action Items generated.");
  };

  const generateAiResponse = (prompt: string): { content: string; citations: { meetingId: string; title: string }[] } => {
    const q = prompt.toLowerCase();
    if (q.includes("action item")) {
      const pending = meetings.flatMap((m) =>
        m.actionItems.map((a) => ({ ...a, meetingTitle: m.title, meetingId: m.id }))
      );
      const list = pending
        .slice(0, 5)
        .map((item) => `• **${item.assignee}** (${item.timestamp}): ${item.text} [${item.completed ? "Done" : "Open"}]`)
        .join("\n");
      return {
        content: `Here are the latest action items extracted across your recent meetings:\n\n${list}\n\nYou have ${pending.filter((i) => !i.completed).length} open items remaining this week.`,
        citations: [
          { meetingId: meetings[0].id, title: meetings[0].title },
          { meetingId: meetings[1].id, title: meetings[1].title },
        ],
      };
    }
    if (q.includes("topic") || q.includes("feature")) {
      return {
        content:
          "Top recurring **#Topics** across 231 conversations this week:\n\n• **New Feature** (64 calls, 98 mentions, +18% trend)\n• **Mobile App** (43 calls, 74 mentions, +12% trend)\n• **API Access** (29 calls, 53 mentions, +10% trend)\n• **Dark Mode** (12 calls, 34 mentions)\n\nVoice commands like *\"highlight that\"* (45 calls) and *\"assign this\"* (76 calls) drove the most automated clips.",
        citations: [
          { meetingId: "product-feedback-agent", title: "Product Feedback Agent" },
          { meetingId: "getting-started-noter", title: "Getting Started with Noter.ai" },
        ],
      };
    }
    if (q.includes("upcoming") || q.includes("meeting") || q.includes("team")) {
      const next = upcomingMeetings[0];
      return {
        content: `Yes! You have **${upcomingMeetings.length} upcoming meetings** on your calendar:\n\n• **${next.title}** (${next.dateGroup} • ${next.timeRange}) — Auto-record is **${next.autoRecord ? "ON" : "OFF"}**${next.isLive ? " (Currently Live!)" : ""}\n• **Weekly Retro** (Monday, May 18 • 03:00 AM)\n• **New Feature Requests** (Monday, May 18 • 06:00 PM)\n\nFrom your last **Product Team Sync**, the team needs to finalize Dark Mode contrast checks and publish the onboarding A/B experiment summary.`,
        citations: [
          { meetingId: "product-team-sync-1", title: "Product Team Sync" },
          { meetingId: "getting-started-noter", title: "Getting Started with Noter.ai" },
        ],
      };
    }
    if (q.includes("deal") || q.includes("pipeline") || q.includes("revenue")) {
      return {
        content:
          "Your Sales Pipeline currently tracks **$124,500** across 18 Open Deals:\n\n• **Fin Edge Annual Plan** ($21,000) — Closed Won (95% Scorecard)\n• **Growthify Enterprise** ($18,000) — Decision Maker Bought In (90% Scorecard)\n• **Banner Labs - Pro Plan** ($12,500) — Qualified to Buy (92% Scorecard, Good Momentum)",
        citations: [{ meetingId: "getting-started-noter", title: "Getting Started with Noter.ai" }],
      };
    }
    return {
      content: `Here is your synthesized **NoteNest AI** briefing for *"${prompt}"*:\n\n• **Key Highlights:** Auto-join adoption rose +4.6% across 231 conversations, and customer interviews highlighted mobile offline capture + API access.\n• **Top Wins:** Banner Labs (92% scorecard) and Growthify Enterprise ($18,000) are advancing smoothly.\n• **Next Recommended Action:** Click **Join Now** on *Meeting with Stakeholder* or review the open action items in *Getting Started with Noter.ai*.`,
      citations: [
        { meetingId: "getting-started-noter", title: "Getting Started with Noter.ai" },
        { meetingId: "product-team-sync-1", title: "Product Team Sync" },
      ],
    };
  };

  const sendAiPrompt = (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    setAiPopoverOpen(false);
    setAiChatOpen(true);
    const userMsg: AskAIChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      createdAt: "Just now",
    };
    const { content, citations } = generateAiResponse(trimmed);
    const botMsg: AskAIChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content,
      citations,
      createdAt: "Just now",
    };
    setAiMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const clearAiChat = () => setAiMessages([]);

  const toggleActionItem = (meetingId: string, actionId: string) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              actionItems: m.actionItems.map((a) =>
                a.id === actionId ? { ...a, completed: !a.completed } : a
              ),
            }
          : m
      )
    );
  };

  const addMeetingComment = (meetingId: string, text: string, timestamp = "0:46") => {
    if (!text.trim()) return;
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              comments: [
                ...m.comments,
                {
                  id: `cm-${Date.now()}`,
                  author: user.name,
                  avatar: "/assets/avatars/user-main.png",
                  timestamp,
                  createdAt: "Just now",
                  text: text.trim(),
                },
              ],
            }
          : m
      )
    );
    pushToast("Comment added", `Pinned to ${timestamp}`);
  };

  const addMeetingTag = (meetingId: string, tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId && !m.tags.includes(clean)
          ? { ...m, tags: [...m.tags, clean] }
          : m
      )
    );
  };

  const toggleUpcomingAutoRecord = (id: string) => {
    setUpcomingMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, autoRecord: !m.autoRecord } : m))
    );
  };

  const updateUpcomingField = (id: string, patch: Partial<UpcomingMeeting>) => {
    setUpcomingMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
    );
  };

  const addUpcomingMeeting = (title: string, timeRange: string) => {
    const newItem: UpcomingMeeting = {
      id: `up-${Date.now()}`,
      title: title || "Quick Sync Meeting",
      dateGroup: "Today, May 16",
      timeRange: timeRange || "04:00 PM - 04:30 PM",
      platform: "google-meet",
      autoRecord: true,
      language: "Eng",
      workspaceAccess: "Team Only",
      template: "Select Template",
      tags: ["Sync"],
      accentGlow: "blue",
    };
    setUpcomingMeetings((prev) => [newItem, ...prev]);
    pushToast("Meeting Scheduled", `"${newItem.title}" added to All Meetings.`);
  };

  const createPlaylist = (title: string, description: string, meetingIds: string[]) => {
    const colors: PlaylistItem["color"][] = ["blue", "purple", "green", "orange"];
    const item: PlaylistItem = {
      id: `pl-${Date.now()}`,
      title: title.trim() || "Untitled Playlist",
      description: description.trim() || "Curated collection of key meeting highlights.",
      meetingIds: meetingIds.length ? meetingIds : [meetings[0].id],
      createdAt: "Just now",
      color: colors[playlists.length % colors.length],
    };
    setPlaylists((prev) => [item, ...prev]);
    pushToast("Playlist Created", `"${item.title}" is ready.`);
  };

  const createStory = (name: string, meetingTitle: string, quote: string) => {
    const newStory: StoryItem = {
      id: `s-${Date.now()}`,
      name: name.trim() || "Untitled Story",
      createdAt: "Just now",
      owner: user.name,
      ownerAvatar: "/assets/avatars/user-main.png",
      ownerColor: "#b3d2ff",
      duration: "32s",
      durationColor: "#2475ed",
      clipsCount: 1,
      iconColor: "blue",
      sections: [
        {
          id: `sec-${Date.now()}`,
          title: "Key Highlight Clip",
          meetingTitle: meetingTitle || "Getting Started with Noter.ai",
          speaker: user.name,
          duration: "32s",
          quote: quote || "Automated customer intelligence captured seamlessly.",
        },
      ],
    };
    setStories((prev) => [newStory, ...prev]);
    pushToast("Story Published", `"${newStory.name}" added to Stories.`);
  };

  const addStorySection = (storyId: string, title: string, meetingTitle: string, quote: string) => {
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              clipsCount: s.clipsCount + 1,
              sections: [
                ...s.sections,
                {
                  id: `sec-${Date.now()}`,
                  title: title || "New Highlight Section",
                  meetingTitle,
                  speaker: user.name,
                  duration: "24s",
                  quote,
                },
              ],
            }
          : s
      )
    );
    pushToast("Section Added", "Clip appended to story reel.");
  };

  const toggleVoiceAgent = (id: string) => {
    setVoiceAgents((prev) =>
      prev.map((v) => (v.id === id ? { ...v, active: !v.active } : v))
    );
  };

  const setupVoiceAgent = (id: string) => {
    setVoiceAgents((prev) =>
      prev.map((v) => (v.id === id ? { ...v, installed: true, active: true } : v))
    );
    const agent = voiceAgents.find((v) => v.id === id);
    pushToast("Voice Agent Activated", `${agent?.name ?? "Agent"} is now live in My Voice Agents.`);
  };

  const createCustomVoiceAgent = (agent: Omit<VoiceAgentItem, "id" | "callsHandled" | "avgCsat">) => {
    const newAgent: VoiceAgentItem = {
      ...agent,
      id: `va-${Date.now()}`,
      callsHandled: 0,
      avgCsat: 5.0,
    };
    setVoiceAgents((prev) => [newAgent, ...prev]);
    pushToast("Custom Voice Agent Created", `${newAgent.name} is active and ready.`);
  };

  const updateCoachingScore = (id: string, score: number) => {
    setCoachingCriteria((prev) =>
      prev.map((c) => (c.id === id ? { ...c, score } : c))
    );
    pushToast("Scorecard Updated", `Rated ${score}/5`);
  };

  const updateDealStage = (id: string, stage: DealItem["stage"]) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)));
    pushToast("Deal Stage Updated", `Moved to ${stage}`);
  };

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i))
    );
    const item = integrations.find((i) => i.id === id);
    if (item) {
      pushToast(
        item.connected ? `${item.name} Disconnected` : `${item.name} Connected`,
        item.connected ? "Integration disabled." : "Workspace sync enabled."
      );
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const updateUser = (patch: Partial<typeof user>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      activeNav,
      setActiveNav,
      sidebarCollapsed,
      setSidebarCollapsed,
      selectedMeetingId,
      openMeetingDetail,
      closeMeetingDetail,
      liveSession,
      startLiveRecording,
      stopLiveRecording,
      upgradeModalOpen,
      setUpgradeModalOpen,
      inviteModalOpen,
      setInviteModalOpen,
      searchModalOpen,
      setSearchModalOpen,
      isAuthenticated,
      isEnteringWorkspace,
      authModal,
      setAuthModal,
      completeAuthentication,
      logout,
      assistantDrawerOpen,
      setAssistantDrawerOpen,
      aiPopoverOpen,
      setAiPopoverOpen,
      aiChatOpen,
      setAiChatOpen,
      aiMessages,
      sendAiPrompt,
      clearAiChat,
      user,
      updateUser,
      meetingLanguage,
      setMeetingLanguage,
      meetings,
      toggleActionItem,
      addMeetingComment,
      addMeetingTag,
      upcomingMeetings,
      toggleUpcomingAutoRecord,
      updateUpcomingField,
      addUpcomingMeeting,
      playlists,
      createPlaylist,
      stories,
      createStory,
      addStorySection,
      voiceAgents,
      toggleVoiceAgent,
      setupVoiceAgent,
      createCustomVoiceAgent,
      coachingCriteria,
      updateCoachingScore,
      deals,
      updateDealStage,
      integrations,
      toggleIntegration,
      notifications,
      markAllNotificationsRead,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      theme,
      activeNav,
      sidebarCollapsed,
      selectedMeetingId,
      liveSession,
      upgradeModalOpen,
      inviteModalOpen,
      searchModalOpen,
      isAuthenticated,
      isEnteringWorkspace,
      authModal,
      assistantDrawerOpen,
      aiPopoverOpen,
      aiChatOpen,
      aiMessages,
      user,
      meetingLanguage,
      meetings,
      upcomingMeetings,
      playlists,
      stories,
      voiceAgents,
      coachingCriteria,
      deals,
      integrations,
      notifications,
      toasts,
    ]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return ctx;
}
