import {
  Activity,
  FolderLock,
  MoreHorizontal,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { teamMembers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusTints: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-orange-50 text-orange-700",
  Inactive: "bg-slate-100 text-slate-600",
};

const permissionCards = [
  {
    icon: FolderLock,
    title: "Project Access",
    description: "Control which projects each member can view and edit",
    action: "Manage Access",
  },
  {
    icon: ShieldCheck,
    title: "Role Permissions",
    description: "Customize what each role can do across your workspace",
    action: "Manage Roles",
  },
  {
    icon: Activity,
    title: "Activity Log",
    description: "Review recent team activity and changes",
    action: "View Activity",
  },
];

export function TeamTab() {
  const active = teamMembers.filter((m) => m.status === "Active").length;
  const pending = teamMembers.filter((m) => m.status === "Pending").length;
  const inactive = teamMembers.filter((m) => m.status === "Inactive").length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Team Management</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Invite, manage, and collaborate with your team members.
              </p>
            </div>
            <Button>
              <UserPlus className="size-4" />
              Invite Member
            </Button>
          </CardHeader>
          <CardContent>
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(
                [
                  [teamMembers.length, "Total Members"],
                  [active, "Active"],
                  [pending, "Pending"],
                  [inactive, "Inactive"],
                ] as const
              ).map(([value, label]) => (
                <div key={label} className="rounded-xl border p-3 text-center">
                  <p className="text-2xl font-extrabold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Projects</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamMembers.map((member) => (
                  <TableRow key={member.email}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className={cn("text-xs font-bold", member.tint)}>
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={cn("rounded-full", member.roleTint)}>
                        {member.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={cn("rounded-full", statusTints[member.status])}>
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{member.projects}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {member.joined}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" aria-label={`Actions for ${member.name}`}>
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          {permissionCards.map((card) => (
            <Card key={card.title}>
              <CardContent className="p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                  <card.icon className="size-5" />
                </span>
                <p className="mt-3 text-sm font-semibold">{card.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {card.description}
                </p>
                <Button variant="ghost" size="sm" className="mt-2 -ml-2 text-primary">
                  {card.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Team Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              {(
                [
                  ["Total Members", teamMembers.length],
                  ["Active", active],
                  ["Pending Invites", pending],
                  ["Seats Used", `${teamMembers.length} of 5`],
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
            <CardTitle className="text-base">Team Storage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Storage Used</span>
              <span className="font-medium">2.4 GB of 10 GB</span>
            </div>
            <Progress value={24} className="mt-2 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              Upgrade your plan for more storage and team seats.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
