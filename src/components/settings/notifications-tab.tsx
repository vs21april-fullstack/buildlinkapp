import { Info, Moon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { notificationCategories } from "@/lib/mock-data";

export function NotificationsTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notification Settings</CardTitle>
            <p className="text-sm text-muted-foreground">
              Choose how and when you want to be notified.
            </p>
          </CardHeader>
          <CardContent>
            {/* Header row */}
            <div className="grid grid-cols-[1fr_repeat(3,3.5rem)] items-center gap-2 border-b pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span>Category</span>
              <span className="text-center">Email</span>
              <span className="text-center">In-App</span>
              <span className="text-center">Push</span>
            </div>
            {notificationCategories.map((category) => (
              <div
                key={category.key}
                className="grid grid-cols-[1fr_repeat(3,3.5rem)] items-center gap-2 border-b py-4 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{category.label}</p>
                  <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                    {category.description}
                  </p>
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
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Moon className="size-4 text-primary" />
              Quiet Hours
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Pause non-urgent notifications during these hours.
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 flex-wrap items-center gap-3">
              <Select defaultValue="22:00">
                <SelectTrigger className="w-32">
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
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="06:00">6:00 AM</SelectItem>
                  <SelectItem value="07:00">7:00 AM</SelectItem>
                  <SelectItem value="08:00">8:00 AM</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">Central Time</span>
            </div>
            <Switch defaultChecked />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="border-primary/30 bg-accent/40">
          <CardContent className="flex gap-3 p-5">
            <Info className="size-4 shrink-0 text-primary" />
            <p className="text-sm text-muted-foreground">
              You&apos;ll still receive important notifications about security
              and account activity during quiet hours.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
