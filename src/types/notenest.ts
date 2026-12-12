export type ThemeMode = "light" | "dark";

export type NavSection =
  | "overview"
  | "meetings"
  | "calendar"
  | "analytics"
  | "playlists"
  | "stories"
  | "voice-agents"
  | "coaching"
  | "deals"
  | "settings"
  | "integrations"
  | "support";

export interface MeetingChapter {
  id: string;
  title: string;
  duration: string;
  startSec: number;
  summary: string;
}

export interface MeetingOutcome {
  id: string;
  text: string;
  timestamp: string;
  startSec: number;
}

export interface MeetingActionItem {
  id: string;
  assignee: string;
  assigneeAvatar?: string;
  assigneeColor?: string;
  text: string;
  timestamp: string;
  completed: boolean;
}

export interface TranscriptLine {
  id: string;
  speaker: string;
  initials: string;
  avatar?: string;
  accent: "green" | "blue" | "purple" | "amber";
  timestamp: string;
  startSec: number;
  text: string;
}

export interface MeetingComment {
  id: string;
  author: string;
  avatar?: string;
  timestamp: string;
  createdAt: string;
  text: string;
}

export interface SpeakerTrack {
  name: string;
  percentage: number;
  duration: string;
  segments: { start: number; width: number }[];
}

export interface Meeting {
  id: string;
  title: string;
  dateGroup: string;
  timeRange: string;
  owner: string;
  ownerAvatar?: string;
  ownerInitials?: string;
  team: string;
  participantsCount: number;
  badgeColor: "pink" | "blue" | "yellow" | "green" | "gray";
  thumbnail: string;
  sharedWithMe?: boolean;
  isMine?: boolean;
  tags: string[];
  views: number;
  durationSec: number;
  durationLabel: string;
  purpose: string;
  chapters: MeetingChapter[];
  outcomes: MeetingOutcome[];
  actionItems: MeetingActionItem[];
  transcript: TranscriptLine[];
  speakerTracks: SpeakerTrack[];
  comments: MeetingComment[];
}

export interface UpcomingMeeting {
  id: string;
  title: string;
  dateGroup: string;
  timeRange: string;
  platform: "google-meet" | "zoom" | "teams";
  autoRecord: boolean;
  isLive?: boolean;
  language: string;
  workspaceAccess: string;
  template: string;
  tags: string[];
  accentGlow: "blue" | "purple" | "orange";
}

export interface PlaylistItem {
  id: string;
  title: string;
  description: string;
  meetingIds: string[];
  createdAt: string;
  color: "blue" | "purple" | "green" | "orange";
}

export interface StoryClipSection {
  id: string;
  title: string;
  meetingTitle: string;
  speaker: string;
  duration: string;
  quote: string;
}

export interface StoryItem {
  id: string;
  name: string;
  createdAt: string;
  owner: string;
  ownerAvatar?: string;
  ownerColor: string;
  duration: string;
  durationColor: string;
  clipsCount: number;
  iconColor: "blue" | "red" | "dark" | "yellow" | "purple" | "pink" | "orange";
  sections: StoryClipSection[];
}

export interface VoiceAgentItem {
  id: string;
  name: string;
  description: string;
  category: string;
  iconBg: string;
  glowColor: string;
  active: boolean;
  installed: boolean;
  voiceModel: string;
  language: string;
  greeting: string;
  callsHandled: number;
  avgCsat: number;
}

export interface CoachingCriterion {
  id: string;
  title: string;
  score: number;
  timestamp: string;
  note: string;
}

export interface DealItem {
  id: string;
  name: string;
  momentum: "Good" | "Medium" | "High" | "Won" | "Lost";
  stage:
    | "Appointment Scheduled"
    | "Qualified to Buy"
    | "Open Deal"
    | "Presentation Scheduled"
    | "Decision Maker Bought In"
    | "Contract Sent"
    | "Closed Won"
    | "Closed Lost";
  owner: string;
  ownerAvatar?: string;
  ownerInitials?: string;
  scorecardAvg: number;
  amount: number;
  amountColor: string;
  closeDate: string;
  nextStep: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  description: string;
  category: "Storage" | "Audio recording" | "Applicant tracking system" | "CRM" | "Communication";
  connected: boolean;
  accent: string;
}

export type AuthModalMode =
  | null
  | "signin"
  | "signup"
  | "forgot"
  | "check-email"
  | "otp"
  | "new-password"
  | "success";

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}
