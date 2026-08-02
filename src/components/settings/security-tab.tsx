import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Circle,
  History,
  KeyRound,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

import { AccountOverviewCard } from "./account-overview-card";
import { SettingsSidebar } from "./settings-sidebar";

const activeSessions = [
  {
    device: "Windows · Chrome",
    location: "Dallas, TX · 192.168.1.24",
    lastActive: "Current session",
    current: true,
  },
  {
    device: "iPhone 14 Pro · BuildLink App",
    location: "Dallas, TX · 10.0.0.8",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    device: "MacBook Pro · Safari",
    location: "Austin, TX · 172.16.4.91",
    lastActive: "Apr 10, 2026",
    current: false,
  },
];

const securityTips = [
  { tip: "Use a strong, unique password", done: true },
  { tip: "Enable two-factor authentication", done: true },
  { tip: "Don't share your login information", done: false },
  { tip: "Review active sessions regularly", done: false },
  { tip: "Sign out of unused devices", done: false },
] as const;

function sessionIcon(device: string) {
  if (device.includes("iPhone")) return Smartphone;
  if (device.includes("MacBook")) return Laptop;
  return Monitor;
}

export function SecurityTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Security</CardTitle>
            <CardDescription>
              Manage your password and keep your account secure.
            </CardDescription>
            <CardAction>
              <Badge
                variant="secondary"
                className="rounded-full bg-emerald-50 text-emerald-700"
              >
                <CheckCircle2 className="size-3" />
                Your account is secured
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Change Password */}
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <KeyRound className="size-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">Change Password</p>
                <p className="text-xs text-muted-foreground">
                  Last changed 3 months ago
                </p>
              </div>
              <Button variant="outline" size="sm" className="shrink-0">
                Change Password
              </Button>
            </div>

            {/* Two-Factor Authentication */}
            <div className="rounded-xl border p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="size-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    Two-Factor Authentication (2FA)
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-emerald-50 text-emerald-700"
                    >
                      Enabled
                    </Badge>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Your account is protected with an authenticator app
                  </p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  Manage 2FA
                </Button>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-lg bg-muted/50 p-3 sm:ml-12">
                <Smartphone className="size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Authenticator App</p>
                  <p className="text-xs text-muted-foreground">
                    Using Google Authenticator
                  </p>
                </div>
              </div>
            </div>

            {/* Active Sessions */}
            <div className="rounded-xl border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">Active Sessions</p>
                  <p className="text-xs text-muted-foreground">
                    View and manage devices signed in to your account
                  </p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  View Sessions
                </Button>
              </div>
              <div className="mt-3 divide-y">
                {activeSessions.map((session) => {
                  const Icon = sessionIcon(session.device);
                  return (
                    <div
                      key={session.device}
                      className="flex items-center gap-3 py-3 last:pb-0"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                          {session.device}
                          {session.current && (
                            <Badge
                              variant="secondary"
                              className="rounded-full bg-emerald-50 text-emerald-700"
                            >
                              Current session
                            </Badge>
                          )}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {session.location}
                        </p>
                      </div>
                      {session.current ? (
                        <span className="shrink-0 text-xs text-muted-foreground">
                          Now
                        </span>
                      ) : (
                        <div className="flex shrink-0 flex-col items-end gap-0.5">
                          <span className="text-xs text-muted-foreground">
                            {session.lastActive}
                          </span>
                          <button
                            type="button"
                            className="text-xs font-medium text-destructive hover:underline"
                          >
                            Sign out
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Login Alerts */}
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Bell className="size-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">Login Alerts</p>
                <p className="text-xs text-muted-foreground">
                  Get notified of new sign-ins to your account
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            {/* Recent Security Activity */}
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <History className="size-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">Recent Security Activity</p>
                <p className="text-xs text-muted-foreground">
                  Review sign-ins, password changes, and security events
                </p>
              </div>
              <Button variant="outline" size="sm" className="shrink-0">
                View Activity
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <AccountOverviewCard />
        <SettingsSidebar>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Security Tips</CardTitle>
              <CardDescription className="text-xs">
                Keep your account secure with these tips.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {securityTips.map(({ tip, done }) => (
                <p key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                  {done ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                  )}
                  {tip}
                </p>
              ))}
              <button
                type="button"
                className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-primary hover:underline"
              >
                Learn more about account security
                <ArrowRight className="size-3.5" />
              </button>
            </CardContent>
          </Card>
        </SettingsSidebar>
      </div>
    </div>
  );
}
