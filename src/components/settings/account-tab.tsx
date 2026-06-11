import {
  AlertTriangle,
  HelpCircle,
  KeyRound,
  Link2,
  Mail,
  MessageCircle,
  Pencil,
  ShieldCheck,
  Trash2,
  UserX,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { currentUser } from "@/lib/mock-data";

const emailPrefs = [
  { label: "Project updates", defaultChecked: true },
  { label: "New messages", defaultChecked: true },
  { label: "Proposal activity", defaultChecked: true },
  { label: "Marketing emails", defaultChecked: false },
];

export function AccountTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Profile Information</CardTitle>
            <Button variant="outline" size="sm">
              <Pencil className="size-3.5" />
              Edit Profile
            </Button>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue={currentUser.name} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input defaultValue={currentUser.email} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input defaultValue={currentUser.phone} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue={currentUser.company} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input defaultValue={currentUser.location} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Business Type</Label>
              <Input defaultValue={currentUser.role} readOnly />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <KeyRound className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium">Change Password</p>
                <p className="text-xs text-muted-foreground">
                  Update your password to keep your account secure
                </p>
              </div>
              <Button variant="outline" size="sm">
                Change
              </Button>
            </div>
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <ShieldCheck className="size-5 text-emerald-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
                Enabled
              </Badge>
            </div>
            <div className="flex items-center gap-3 rounded-xl border p-4">
              <Link2 className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium">Connected Accounts</p>
                <p className="text-xs text-muted-foreground">
                  Manage your connected third-party accounts
                </p>
              </div>
              <Badge variant="secondary" className="rounded-full">
                2 Connected
              </Badge>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <UserX className="size-5 text-amber-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Deactivate Account</p>
                <p className="text-xs text-muted-foreground">
                  Temporarily deactivate your account
                </p>
              </div>
              <Button variant="outline" size="sm">
                Deactivate
              </Button>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
              <Trash2 className="size-5 text-destructive" />
              <div className="flex-1">
                <p className="text-sm font-medium text-destructive">
                  Delete Account
                </p>
                <p className="text-xs text-muted-foreground">
                  Permanently delete your account and data
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              {(
                [
                  ["Member Since", currentUser.memberSince],
                  ["Projects Created", "18"],
                  ["Reviews Written", "10"],
                  ["Items Saved", "24"],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Email Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {emailPrefs.map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <span className="text-sm">{pref.label}</span>
                <Switch defaultChecked={pref.defaultChecked} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Help & Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {(
              [
                [HelpCircle, "Help Center"],
                [MessageCircle, "Contact Support"],
                [Mail, "Provide Feedback"],
              ] as const
            ).map(([Icon, label]) => (
              <button
                key={label}
                type="button"
                className="flex w-full items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="size-4" />
                {label}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/60">
          <CardContent className="flex gap-3 p-4">
            <AlertTriangle className="size-4 shrink-0 text-amber-600" />
            <p className="text-xs text-amber-800">
              Account changes here are demo-only until the backend milestone.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
