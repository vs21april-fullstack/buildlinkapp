import {
  Bell,
  CreditCard,
  Shield,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AccountTab } from "@/components/settings/account-tab";
import { BillingTab } from "@/components/settings/billing-tab";
import { NotificationsTab } from "@/components/settings/notifications-tab";
import { PreferencesTab } from "@/components/settings/preferences-tab";
import { SecurityTab } from "@/components/settings/security-tab";
import { TeamTab } from "@/components/settings/team-tab";
import { getTeamMembers } from "@/lib/data";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const teamMembers = await getTeamMembers();
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account, preferences, and application settings.
        </p>
      </div>

      <Tabs defaultValue="account">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="account" className="px-3">
            <User className="size-3.5" />
            Account
          </TabsTrigger>
          <TabsTrigger value="notifications" className="px-3">
            <Bell className="size-3.5" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="preferences" className="px-3">
            <SlidersHorizontal className="size-3.5" />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="security" className="px-3">
            <Shield className="size-3.5" />
            Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="px-3">
            <CreditCard className="size-3.5" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="team" className="px-3">
            <Users className="size-3.5" />
            Team
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="mt-4">
          <AccountTab />
        </TabsContent>
        <TabsContent value="notifications" className="mt-4">
          <NotificationsTab />
        </TabsContent>
        <TabsContent value="preferences" className="mt-4">
          <PreferencesTab />
        </TabsContent>
        <TabsContent value="security" className="mt-4">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="billing" className="mt-4">
          <BillingTab />
        </TabsContent>
        <TabsContent value="team" className="mt-4">
          <TeamTab members={teamMembers} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
