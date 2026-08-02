import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

import { AccountOverviewCard } from "./account-overview-card";
import { SettingsSidebar } from "./settings-sidebar";

function PreferenceRow({
  label,
  description,
  children,
}: {
  label: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <Label>{label}</Label>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

function PreferenceSelect({
  label,
  description,
  defaultValue,
  options,
}: {
  label: string;
  description: string;
  defaultValue: string;
  options: string[];
}) {
  return (
    <PreferenceRow label={label} description={description}>
      <Select defaultValue={defaultValue}>
        <SelectTrigger className="sm:w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </PreferenceRow>
  );
}

function GroupHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-sm font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  );
}

const summaryRows = [
  ["Language", "English (US)"],
  ["Time Zone", "(UTC-06:00) Central Time"],
  ["Default Project View", "Card View"],
  ["Search Radius", "50 miles"],
  ["Email Digest", "Daily"],
] as const;

export function PreferencesTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preferences</CardTitle>
            <CardDescription>
              Customize your experience and default settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <GroupHeading>Profile &amp; Display</GroupHeading>
            <PreferenceSelect
              label="Language"
              description="Select your preferred display language"
              defaultValue="English (US)"
              options={["English (US)", "Español", "Français"]}
            />
            <PreferenceSelect
              label="Date Format"
              description="How dates are displayed across the app"
              defaultValue="MM/DD/YYYY"
              options={["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"]}
            />
            <PreferenceSelect
              label="Time Zone"
              description="Used for deadlines, reminders, and notifications"
              defaultValue="(UTC-06:00) Central Time (US & Canada)"
              options={[
                "(UTC-05:00) Eastern Time (US & Canada)",
                "(UTC-06:00) Central Time (US & Canada)",
                "(UTC-07:00) Mountain Time (US & Canada)",
                "(UTC-08:00) Pacific Time (US & Canada)",
              ]}
            />

            <Separator />

            <GroupHeading>Project &amp; Search Preferences</GroupHeading>
            <PreferenceSelect
              label="Default Project View"
              description="How your projects are displayed by default"
              defaultValue="Card View"
              options={["Card View", "List View", "Table View"]}
            />
            <PreferenceSelect
              label="Default Search Radius"
              description="Default distance when searching for contractors"
              defaultValue="50 miles"
              options={["25 miles", "50 miles", "100 miles", "Statewide"]}
            />
            <PreferenceRow
              label="Show Completed Projects"
              description="Display completed projects in your project list"
            >
              <Switch defaultChecked />
            </PreferenceRow>

            <Separator />

            <GroupHeading>Communication Preferences</GroupHeading>
            <PreferenceSelect
              label="Default Message Type"
              description="Pre-selected type for new conversations"
              defaultValue="Project Inquiry"
              options={["Project Inquiry", "General Question", "Proposal Discussion"]}
            />
            <PreferenceSelect
              label="Email Digest"
              description="How often you receive summary emails"
              defaultValue="Daily"
              options={["Real-time", "Daily", "Weekly", "Never"]}
            />
            <PreferenceRow
              label="Newsletter"
              description="Receive tips, product updates, and industry news"
            >
              <Switch />
            </PreferenceRow>

            <Separator />

            <GroupHeading>Privacy &amp; Visibility</GroupHeading>
            <PreferenceSelect
              label="Profile Visibility"
              description="Control who can see your profile"
              defaultValue="Visible to all"
              options={["Visible to all", "Verified members only", "Hidden"]}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <AccountOverviewCard />
        <SettingsSidebar>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Preferences Summary</CardTitle>
              <CardDescription className="text-xs">
                Here&apos;s a quick look at your current preferences.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                {summaryRows.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="shrink-0 text-muted-foreground">{label}</dt>
                    <dd className="truncate text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <Button variant="outline" size="sm" className="mt-5 w-full rounded-full">
                <RotateCcw className="size-3.5" />
                Reset to Defaults
              </Button>
            </CardContent>
          </Card>
        </SettingsSidebar>
      </div>
    </div>
  );
}
