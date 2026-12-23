import {
  BookOpen,
  Pencil,
  Image,
  MessageCircle,
  Heart,
  Flag,
  Globe,
  Calculator,
  Music,
  Home,
  Bot,
  Trophy
} from "lucide-react";

export const HOME_PAGE = "home";
export const AI_TEACHER_PAGE = "ai-teacher";
export const PROGRESS_PAGE = "progress";

/**
 * Single source of truth for the learning areas shown in the sidebar,
 * on the home screen and in the lesson pages. Slugs match the
 * lesson_categories table in the database.
 */
export const MODULES = [
  {
    slug: "reading",
    name: "Reading Academy",
    navLabel: "Reading",
    description: "Discover letters, sounds and words.",
    icon: BookOpen,
    color: "#E8F0FF",
    emoji: "📖"
  },
  {
    slug: "writing",
    name: "Writing Academy",
    navLabel: "Writing",
    description: "Practise writing and spelling.",
    icon: Pencil,
    color: "#FFF0E5",
    emoji: "✍️"
  },
  {
    slug: "pictures",
    name: "Picture Learning",
    navLabel: "Pictures",
    description: "Name everyday objects.",
    icon: Image,
    color: "#E6F8EE",
    emoji: "🖼️"
  },
  {
    slug: "speaking",
    name: "Speaking Academy",
    navLabel: "Speaking",
    description: "Learn to communicate confidently.",
    icon: MessageCircle,
    color: "#F4EAFE",
    emoji: "🗣️"
  },
  {
    slug: "manners",
    name: "Good Manners",
    navLabel: "Manners",
    description: "Learn kindness and respect.",
    icon: Heart,
    color: "#FFEAF0",
    emoji: "💚"
  },
  {
    slug: "kenya",
    name: "Discover Kenya",
    navLabel: "Kenya",
    description: "Explore our beautiful country.",
    icon: Flag,
    color: "#FFF1E5",
    emoji: "🇰🇪"
  },
  {
    slug: "world",
    name: "World Explorer",
    navLabel: "World",
    description: "Discover the world.",
    icon: Globe,
    color: "#E7F4FF",
    emoji: "🌍"
  },
  {
    slug: "mathematics",
    name: "Mathematics",
    navLabel: "Maths",
    description: "Numbers, shapes and counting.",
    icon: Calculator,
    color: "#F0EDFF",
    emoji: "🔢"
  },
  {
    slug: "stories",
    name: "Songs & Stories",
    navLabel: "Stories",
    description: "Learn through fun stories.",
    icon: Music,
    color: "#FFF6D9",
    emoji: "🎵"
  }
];

export const NAV_ITEMS = [
  { id: HOME_PAGE, label: "Home", icon: Home },
  ...MODULES.map((module) => ({ id: module.slug, label: module.navLabel, icon: module.icon })),
  { id: PROGRESS_PAGE, label: "My Progress", icon: Trophy },
  { id: AI_TEACHER_PAGE, label: "AI Teacher", icon: Bot }
];

export function getModule(slug) {
  return MODULES.find((module) => module.slug === slug) || null;
}
