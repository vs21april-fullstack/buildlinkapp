import {
  Bookmark,
  Calendar,
  FolderKanban,
  Star,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentProfile } from "@/lib/data";

export async function AccountOverviewCard() {
  const profile = await getCurrentProfile();
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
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
