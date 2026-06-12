import type { ReactNode } from "react";
import {
  Bookmark,
  BookOpen,
  Calendar,
  ExternalLink,
  FolderKanban,
  MessageCircle,
  MessageSquareText,
  Star,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { getCurrentProfile } from "@/lib/data";

/* ------------------------------------------------------------------ */
/* Account Overview                                                    */
/* ------------------------------------------------------------------ */

export async function AccountOverviewCard() {
  const profile = await getCurrentProfile();
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "—";

  const overviewRows = [
    { icon: Calendar, label: "Member Since", value: memberSince },
    { icon: FolderKanban, label: "Projects Created", value: "18" },
    { icon: Star, label: "Reviews Written", value: "12" },
    { icon: Bookmark, label: "Items Saved", value: "24" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {overviewRows.map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <row.icon className="size-4" />
            </span>
            <span className="flex-1 text-sm text-muted-foreground">
              {row.label}
            </span>
            <span className="text-sm font-semibold">{row.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Help & Support                                                      */
/* ------------------------------------------------------------------ */

export type HelpLink = {
  icon: LucideIcon;
  label: string;
  sublabel?: string;
};

const defaultHelpLinks: HelpLink[] = [
  {
    icon: BookOpen,
    label: "Help Center",
    sublabel: "Browse articles and guides",
  },
  {
    icon: MessageCircle,
    label: "Contact Support",
    sublabel: "Get help from our team",
  },
  {
    icon: MessageSquareText,
    label: "Provide Feedback",
    sublabel: "Share your thoughts",
  },
];

export function HelpSupportCard({ links = defaultHelpLinks }: { links?: HelpLink[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Help &amp; Support</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            className="group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted/60"
          >
            <link.icon className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {link.label}
              </span>
              {link.sublabel && (
                <span className="block truncate text-xs text-muted-foreground">
                  {link.sublabel}
                </span>
              )}
            </span>
            <ExternalLink className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          </button>
        ))}
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Email Preferences (Account + Notifications tabs)                    */
/* ------------------------------------------------------------------ */

const emailPrefs = [
  {
    label: "Project updates",
    description: "Updates on projects you're following",
    defaultChecked: true,
  },
  {
    label: "New messages",
    description: "When you receive a new message",
    defaultChecked: true,
  },
  {
    label: "Proposal activity",
    description: "Updates on proposals and bids",
    defaultChecked: true,
  },
  {
    label: "Marketing emails",
    description: "News, tips, and promotions",
    defaultChecked: false,
  },
] as const;

export function EmailPreferencesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Email Preferences</CardTitle>
        <CardDescription className="text-xs">
          Choose what emails you&apos;d like to receive.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {emailPrefs.map((pref) => (
          <div key={pref.label} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium">{pref.label}</p>
              <p className="truncate text-xs text-muted-foreground">
                {pref.description}
              </p>
            </div>
            <Switch defaultChecked={pref.defaultChecked} />
          </div>
        ))}
        <button
          type="button"
          className="text-sm font-medium text-primary hover:underline"
        >
          Manage Notification Settings
        </button>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Shared sidebar shell                                                */
/* ------------------------------------------------------------------ */

export function SettingsSidebar({
  children,
  helpLinks,
}: {
  children?: ReactNode;
  helpLinks?: HelpLink[];
}) {
  return (
    <div className="space-y-6">
      <AccountOverviewCard />
      {children}
      <HelpSupportCard links={helpLinks} />
    </div>
  );
}
