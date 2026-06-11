import {
  Bell,
  CheckCircle2,
  History,
  KeyRound,
  Laptop,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { activeSessions } from "@/lib/mock-data";

const securityTips = [
  "Keep your account secure with 2FA",
  "Use a strong, unique password",
  "Review active sessions regularly",
  "Don't share your login credentials",
  "Sign out on shared devices",
];

export function SecurityTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Security</CardTitle>
            <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
              Your account is secured
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <KeyRound className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium">Change Password</p>
                <p className="text-xs text-muted-foreground">
                  Last changed 3 months ago
                </p>
              </div>
              <Button variant="outline" size="sm">
                Change Password
              </Button>
            </div>

            <div className="flex items-center gap-3 rounded-xl border p-4">
              <ShieldCheck className="size-5 text-emerald-600" />
              <div className="flex-1">
                <p className="flex items-center gap-2 text-sm font-medium">
                  Two-Factor Authentication (2FA)
                  <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
                    Enabled
                  </Badge>
                </p>
                <p className="text-xs text-muted-foreground">
                  Using Google Authenticator
                </p>
              </div>
              <Button variant="outline" size="sm">
                Manage 2FA
              </Button>
            </div>

            <div className="flex items-center gap-3 rounded-xl border p-4">
              <Bell className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium">Login Alerts</p>
                <p className="text-xs text-muted-foreground">
                  Get notified of new sign-ins to your account
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Active Sessions</CardTitle>
            <Button variant="ghost" size="sm">
              View All Sessions
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeSessions.map((session) => (
              <div
                key={session.device}
                className="flex items-center gap-3 rounded-xl border p-4"
              >
                {session.device.includes("iPhone") ? (
                  <Smartphone className="size-5 text-muted-foreground" />
                ) : (
                  <Laptop className="size-5 text-muted-foreground" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    {session.device}
                    {session.current && (
                      <Badge variant="secondary" className="rounded-full bg-blue-50 text-blue-700">
                        Current session
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {session.location} · {session.lastActive}
                  </p>
                </div>
                {!session.current && (
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    Sign out
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="size-4 text-muted-foreground" />
              Recent Security Activity
            </CardTitle>
            <Button variant="ghost" size="sm">
              View Activity
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              ["Successful sign-in from Windows · Chrome", "Today, 8:14 AM"],
              ["Password verified for billing change", "Apr 15, 2026"],
              ["New device signed in — iPhone 14 Pro", "Apr 10, 2026"],
            ].map(([event, time]) => (
              <div key={event} className="flex justify-between gap-4">
                <span className="text-muted-foreground">{event}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Security Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {securityTips.map((tip) => (
              <p key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                {tip}
              </p>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
