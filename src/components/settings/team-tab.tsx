"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  FolderLock,
  HelpCircle,
  MessageCircle,
  MoreHorizontal,
  Search,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TeamMember } from "@/lib/types";
import { cn } from "@/lib/utils";

import { SettingsSidebar, type HelpLink } from "./settings-sidebar";

const statusTints: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Inactive: "bg-slate-100 text-slate-600",
};

const roleChart: { role: string; dot: string; stroke: string }[] = [
  { role: "Owner", dot: "bg-navy", stroke: "stroke-navy" },
  { role: "Admin", dot: "bg-violet-500", stroke: "stroke-violet-500" },
  { role: "Project Manager", dot: "bg-blue-500", stroke: "stroke-blue-500" },
  { role: "Estimator", dot: "bg-emerald-500", stroke: "stroke-emerald-500" },
  { role: "Viewer", dot: "bg-slate-400", stroke: "stroke-slate-400" },
];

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
    description: "Define what each role can do across your workspace",
    action: "Manage Roles",
  },
  {
    icon: Activity,
    title: "Activity Log",
    description: "Review actions taken by your team members",
    action: "View Activity",
  },
];

const teamHelpLinks: HelpLink[] = [
  { icon: BookOpen, label: "Team Management Guide" },
  { icon: HelpCircle, label: "Permissions FAQ" },
  { icon: MessageCircle, label: "Contact Support" },
];

function TeamDonut({ members }: { members: TeamMember[] }) {
  const segments = useMemo(() => {
    const counted = roleChart
      .map((entry) => {
        const count = members.filter((m) => m.role === entry.role).length;
        return { ...entry, count, pct: members.length > 0 ? (count / members.length) * 100 : 0 };
      })
      .filter((segment) => segment.count > 0);
    return counted.map((segment, index) => ({
      ...segment,
      offset: counted
        .slice(0, index)
        .reduce((sum, prev) => sum + prev.pct, 0),
    }));
  }, [members]);

  return (
    <div>
      <div className="flex justify-center">
        <div className="relative size-32">
          <svg viewBox="0 0 36 36" className="size-full -rotate-90">
            {segments.map((segment) => (
              <circle
                key={segment.role}
                cx="18"
                cy="18"
                r="15.9155"
                fill="none"
                strokeWidth="3.6"
                strokeDasharray={`${Math.max(segment.pct - 1.5, 0)} ${100 - Math.max(segment.pct - 1.5, 0)}`}
                strokeDashoffset={-segment.offset}
                strokeLinecap="round"
                className={segment.stroke}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-extrabold leading-none">
              {members.length}
            </span>
            <span className="text-xs text-muted-foreground">Members</span>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {segments.map((segment) => (
          <div key={segment.role} className="flex items-center gap-2 text-sm">
            <span className={cn("size-2 shrink-0 rounded-full", segment.dot)} />
            <span className="flex-1 text-muted-foreground">{segment.role}</span>
            <span className="font-semibold">{segment.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeamTab({ members }: { members: TeamMember[] }) {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");

  const active = members.filter((m) => m.status === "Active").length;
  const pending = members.filter((m) => m.status === "Pending").length;
  const inactive = members.filter((m) => m.status === "Inactive").length;

  const filteredMembers = members.filter((member) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.email.toLowerCase().includes(q);
    const matchesRole = roleFilter === "All Roles" || member.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  const stats = [
    { value: members.length, label: "Total Members", dot: "bg-primary" },
    { value: active, label: "Active", dot: "bg-emerald-500" },
    { value: pending, label: "Pending", dot: "bg-amber-500" },
    { value: inactive, label: "Inactive", dot: "bg-slate-400" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Team Management</CardTitle>
            <CardDescription>
              Invite, manage, and collaborate with your team members.
            </CardDescription>
            <CardAction>
              <Button>
                <UserPlus className="size-4" />
                Invite Member
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {/* Stat chips */}
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border p-3">
                  <p className="flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", stat.dot)} />
                    <span className="text-2xl font-extrabold leading-none">
                      {stat.value}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Toolbar */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search team members..."
                  className="pl-9"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["All Roles", ...roleChart.map((r) => r.role)].map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                {filteredMembers.map((member) => (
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
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Actions for ${member.name}`}
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Change Role</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive">
                            Remove from Team
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredMembers.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="py-8 text-center text-sm text-muted-foreground"
                    >
                      No team members match your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Team Permissions */}
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            Team Permissions
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Manage what your team can see and do.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {permissionCards.map((card) => (
              <Card key={card.title}>
                <CardContent className="flex h-full flex-col p-5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                    <card.icon className="size-5" />
                  </span>
                  <p className="mt-3 text-sm font-semibold">{card.title}</p>
                  <p className="mt-1 flex-1 text-xs text-muted-foreground">
                    {card.description}
                  </p>
                  <button
                    type="button"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {card.action}
                    <ArrowRight className="size-3.5" />
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <SettingsSidebar helpLinks={teamHelpLinks}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Team Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <TeamDonut members={members} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Team Storage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-muted-foreground">2.4 GB of 10 GB used</span>
              <span className="font-semibold">24%</span>
            </div>
            <Progress value={24} className="mt-2 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              Upgrade your plan for more storage and team seats.
            </p>
          </CardContent>
        </Card>
      </SettingsSidebar>
    </div>
  );
}
