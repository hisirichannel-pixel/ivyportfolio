import {
  ArrowUpRight,
  Clapperboard,
  Palette,
  PenTool,
  Sparkles,
  Video,
  Wand2
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Professional Work", href: "#work" },
  { label: "YouTube Channels", href: "#youtube" },
  { label: "Contact", href: "#contact" }
];

export const identityRoles = [
  "Graphic Designer",
  "Video Editor",
  "Social Media Marketing Content Producer"
];

export const creativeSignals = [
  {
    title: "Story first",
    body: "Future case studies can open with the idea, mood, and audience before the final artifact.",
    icon: PenTool
  },
  {
    title: "Designed movement",
    body: "The system already supports reveal timing, interactive cards, and motion-led transitions.",
    icon: Sparkles
  },
  {
    title: "Media fluent",
    body: "Design, video, marketing, and AI work can live together without becoming a static resume.",
    icon: Clapperboard
  }
];

export const workTracks = [
  {
    title: "EduYoung Australia",
    label: "Professional Work",
    icon: Wand2,
    status: "Digital Designer & Social Media Content Producer"
  },
  {
    title: "Graphic Design",
    label: "Visual Systems",
    icon: Palette,
    status: "Expandable gallery"
  },
  {
    title: "Video Production",
    label: "Motion Stories",
    icon: Video,
    status: "Project timeline"
  },
  {
    title: "Marketing Content",
    label: "Campaign Assets",
    icon: ArrowUpRight,
    status: "Content library"
  }
];

export const youtubeTracks = [
  {
    title: "Siri Sims Studio",
    tone: "A cinematic storytelling channel for long-form narrative content, original stories, audience retention, and visual storytelling techniques.",
    status: "80,500+ subscribers"
  },
  {
    title: "Siri Studio TV",
    tone: "An AI-focused creative sandbox exploring AI-generated visuals, video, audio, voice, directing, editing, and cinematic production workflows.",
    status: "AI creative sandbox"
  }
];
