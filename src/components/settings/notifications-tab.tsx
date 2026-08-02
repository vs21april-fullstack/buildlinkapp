import {
  Briefcase,
  FileText,
  Info,
  Megaphone,
  MessageSquare,
  Moon,
  Pencil,
  ShieldCheck,
  Star,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

import { AccountOverviewCard } from "./account-overview-card";
import { EmailPreferencesCard, SettingsSidebar } from "./settings-sidebar";

const notificationCategories = [
  {
    key: "projects",
    label: "Project updates",
    description: "New activity, status changes, and updates to projects you're following",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "messages",
    label: "Messages",
    description: "New messages from contractors and subcontractors",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "proposals",
    label: "Proposals & bids",
    description: "New proposals, bids, and proposal activity",
    email: true,
    inApp: true,
    push: false,
  },
  {
    key: "reviews",
    label: "Reviews & ratings",
    description: "New reviews, replies, and rating updates",
    email: false,
    inApp: true,
    push: false,
  },
  {
    key: "security",
    label: "Account & security",
    description: "Security alerts, password changes, and account notifications",
    email: true,
    inApp: true,
    push: true,
  },
  {
    key: "marketing",
    label: "Marketing & tips",
    description: "Product updates, tips, and promotional emails",
    email: false,
    inApp: false,
    push: false,
  },
];

const categoryStyles: Record<string, { icon: LucideIcon; tint: string }> = {
  projects: { icon: Briefcase, tint: "bg-orange-50 text-orange-600" },
  messages: { icon: MessageSquare, tint: "bg-blue-50 text-blue-600" },
  proposals: { icon: FileText, tint: "bg-emerald-50 text-emerald-600" },
  reviews: { icon: Star, tint: "bg-amber-50 text-amber-600" },
  security: { icon: ShieldCheck, tint: "bg-violet-50 text-violet-600" },
  marketing: { icon: Megaphone, tint: "bg-rose-50 text-rose-600" },
};

export function NotificationsTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notification Settings</CardTitle>
            <CardDescription>
              Choose how and when you want to be notified.
            </CardDescription>
            <CardAction>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <Pencil className="size-3.5" />
                Edit Preferences
              </button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {/* Header row */}
            <div className="grid grid-cols-[1fr_repeat(3,3.5rem)] items-center gap-2 border-b pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span aria-hidden />
              <span className="text-center">Email</span>
              <span className="text-center">In-App</span>
              <span className="text-center">Push</span>
            </div>

            {notificationCategories.map((category) => {
              const style = categoryStyles[category.key] ?? categoryStyles.projects;
              return (
                <div
                  key={category.key}
                  className="grid grid-cols-[1fr_repeat(3,3.5rem)] items-center gap-2 border-b py-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "hidden size-9 shrink-0 items-center justify-center rounded-lg sm:flex",
                        style.tint,
                      )}
                    >
                      <style.icon className="size-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{category.label}</p>
                      <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <span className="flex justify-center">
                    <Switch defaultChecked={category.email} />
                  </span>
                  <span className="flex justify-center">
                    <Switch defaultChecked={category.inApp} />
                  </span>
                  <span className="flex justify-center">
                    <Switch defaultChecked={category.push} />
                  </span>
                </div>
              );
            })}

            {/* Quiet hours */}
            <div className="pt-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Moon className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Quiet hours</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Pause non-urgent notifications during these hours
                    </p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 sm:pl-12">
                <span className="text-sm text-muted-foreground">From</span>
                <Select defaultValue="22:00">
                  <SelectTrigger className="w-30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="21:00">9:00 PM</SelectItem>
                    <SelectItem value="22:00">10:00 PM</SelectItem>
                    <SelectItem value="23:00">11:00 PM</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-sm text-muted-foreground">to</span>
                <Select defaultValue="07:00">
                  <SelectTrigger className="w-30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="06:00">6:00 AM</SelectItem>
                    <SelectItem value="07:00">7:00 AM</SelectItem>
                    <SelectItem value="08:00">8:00 AM</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-sm text-muted-foreground">
                  (Central Time)
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-accent/40 p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            You&apos;ll still receive important notifications about security and
            account activity during quiet hours.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <AccountOverviewCard />
        <SettingsSidebar>
          <EmailPreferencesCard />
        </SettingsSidebar>
      </div>
    </div>
  );
}
