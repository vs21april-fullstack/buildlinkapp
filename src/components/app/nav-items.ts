import {
  Bookmark,
  Briefcase,
  LayoutDashboard,
  MessageSquare,
  Search,
  Settings,
  Star,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
};

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: Briefcase },
  { label: "Find Contractors", href: "/contractors", icon: Search },
  { label: "Messages", href: "/messages", icon: MessageSquare, badge: 2 },
  { label: "My Profile", href: "/profile", icon: UserRound },
  { label: "Reviews", href: "/reviews", icon: Star },
  { label: "Saved", href: "/saved", icon: Bookmark },
  { label: "Settings", href: "/settings", icon: Settings },
];
