import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

function PreferenceSelect({
  label,
  defaultValue,
  options,
}: {
  label: string;
  defaultValue: string;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <Label className="shrink-0">{label}</Label>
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
    </div>
  );
}

export function PreferencesTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profile & Display</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <PreferenceSelect
              label="Language"
              defaultValue="English (US)"
              options={["English (US)", "Español", "Français"]}
            />
            <PreferenceSelect
              label="Date Format"
              defaultValue="MM/DD/YYYY"
              options={["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"]}
            />
            <PreferenceSelect
              label="Time Zone"
              defaultValue="(UTC-06:00) Central Time (US & Canada)"
              options={[
                "(UTC-05:00) Eastern Time (US & Canada)",
                "(UTC-06:00) Central Time (US & Canada)",
                "(UTC-07:00) Mountain Time (US & Canada)",
                "(UTC-08:00) Pacific Time (US & Canada)",
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Project & Search Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <PreferenceSelect
              label="Default Project View"
              defaultValue="Card View"
              options={["Card View", "List View", "Table View"]}
            />
            <PreferenceSelect
              label="Default Search Radius"
              defaultValue="50 miles"
              options={["25 miles", "50 miles", "100 miles", "Statewide"]}
            />
            <div className="flex items-center justify-between">
              <div>
                <Label>Show Completed Projects</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Display completed projects in your project list
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Communication Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <PreferenceSelect
              label="Default Message Type"
              defaultValue="Project Inquiry"
              options={["Project Inquiry", "General Question", "Proposal Discussion"]}
            />
            <PreferenceSelect
              label="Email Digest"
              defaultValue="Daily"
              options={["Real-time", "Daily", "Weekly", "Never"]}
            />
            <div className="flex items-center justify-between">
              <div>
                <Label>Newsletter</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Receive tips, product updates, and industry news
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Privacy & Visibility</CardTitle>
          </CardHeader>
          <CardContent>
            <PreferenceSelect
              label="Profile Visibility"
              defaultValue="Visible to all"
              options={["Visible to all", "Verified members only", "Hidden"]}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preferences Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              {(
                [
                  ["Language", "English (US)"],
                  ["Time Zone", "(UTC-06:00) Central"],
                  ["Default View", "Card View"],
                  ["Search Radius", "50 miles"],
                  ["Email Digest", "Daily"],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <Button variant="outline" size="sm" className="mt-5 w-full rounded-full">
              <RotateCcw className="size-3.5" />
              Reset to Defaults
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
