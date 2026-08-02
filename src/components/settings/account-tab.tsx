import {
  ChevronRight,
  KeyRound,
  Link2,
  Pencil,
  ShieldCheck,
  Trash2,
  UserX,
  type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCurrentProfile } from "@/lib/data";
import { cn } from "@/lib/utils";

import { AccountOverviewCard } from "./account-overview-card";
import { AvatarUploadButton } from "./avatar-upload-button";
import { EmailPreferencesCard, SettingsSidebar } from "./settings-sidebar";

type AccountRow = {
  icon: LucideIcon;
  iconTint: string;
  title: string;
  description: string;
  trailing?: "enabled" | "connected";
  destructive?: boolean;
};

const accountRows: AccountRow[] = [
  {
    icon: KeyRound,
    iconTint: "bg-blue-50 text-blue-600",
    title: "Change Password",
    description: "Update your password to keep your account secure",
  },
  {
    icon: ShieldCheck,
    iconTint: "bg-emerald-50 text-emerald-600",
    title: "Two-Factor Authentication",
    description: "Add an extra layer of security to your account",
    trailing: "enabled",
  },
  {
    icon: Link2,
    iconTint: "bg-violet-50 text-violet-600",
    title: "Connected Accounts",
    description: "Manage your connected third-party accounts",
    trailing: "connected",
  },
  {
    icon: UserX,
    iconTint: "bg-amber-50 text-amber-600",
    title: "Deactivate Account",
    description: "Temporarily deactivate your account",
  },
  {
    icon: Trash2,
    iconTint: "bg-red-50 text-red-600",
    title: "Delete Account",
    description: "Permanently delete your account and data",
    destructive: true,
  },
];

export async function AccountTab() {
  const profile = await getCurrentProfile();

  const profileFields = [
    { label: "Full Name", value: profile?.fullName || "" },
    { label: "Email Address", value: profile?.email || "" },
    { label: "Phone Number", value: "" },
    { label: "Company Name", value: profile?.company || "" },
    { label: "Location", value: "" },
    { label: "Business Type", value: profile?.accountType || "" },
  ];

  const initials = profile?.fullName
    ? profile.fullName.split(" ").map((w: string) => w[0]).slice(0, 2).join("").toUpperCase()
    : "ME";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profile Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="shrink-0">
                <div className="relative w-fit">
                  <Avatar className="size-20">
                    <AvatarFallback className="bg-navy text-lg font-bold text-white">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <AvatarUploadButton />
                </div>
              </div>
              <div className="grid flex-1 gap-5 sm:grid-cols-2">
                {profileFields.map((field) => (
                  <div key={field.label} className="space-y-2">
                    <Label className="text-xs text-muted-foreground">
                      {field.label}
                    </Label>
                    <Input defaultValue={field.value} readOnly />
                  </div>
                ))}
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-5">
              <Pencil className="size-3.5" />
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {accountRows.map((row) => (
              <button
                key={row.title}
                type="button"
                className="group flex w-full items-center gap-3 px-1 py-3.5 text-left transition-colors first:pt-1 last:pb-1 hover:bg-muted/40"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg",
                    row.iconTint,
                  )}
                >
                  <row.icon className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-sm font-medium",
                      row.destructive && "text-destructive",
                    )}
                  >
                    {row.title}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {row.description}
                  </span>
                </span>
                {row.trailing === "enabled" && (
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-emerald-50 text-emerald-700"
                  >
                    Enabled
                  </Badge>
                )}
                {row.trailing === "connected" && (
                  <span className="text-xs text-muted-foreground">
                    3 Connected
                  </span>
                )}
                <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </CardContent>
        </Card>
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
