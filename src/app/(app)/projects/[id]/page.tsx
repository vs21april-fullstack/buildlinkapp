import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Archive,
  ArrowLeft,
  Calendar,
  ChevronDown,
  Copy,
  FileText,
  Globe,
  MapPin,
  MessageSquare,
  Pencil,
  Share2,
  Trash2,
} from "lucide-react";

import { ProgressDonut } from "@/components/app/progress-donut";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getConversations, getProject, getTeamMembers } from "@/lib/data";
import { cn } from "@/lib/utils";

import { ActivityItem } from "./activity-item";
import { FileCard } from "./file-card";
import { StatusStepper } from "./status-stepper";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);
  return { title: project?.name ?? "Project" };
}

const monthNums: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

/** "Apr 10, 2026" -> "#PRJ-2026-0410" */
function projectRef(posted: string, id: string) {
  const m = posted.match(/^([A-Za-z]{3}) (\d{1,2}), (\d{4})$/);
  if (!m) return `#PRJ-${id.slice(0, 8).toUpperCase()}`;
  return `#PRJ-${m[3]}-${monthNums[m[1]] ?? "01"}${m[2].padStart(2, "0")}`;
}

const roleAccess: Record<string, string> = {
  Owner: "Full access",
  Admin: "Full access",
  "Project Manager": "Can manage & edit",
  Estimator: "Can view & quote",
  Viewer: "View only",
};

const memberStatusTints: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-600",
  Inactive: "bg-slate-100 text-slate-600",
};

const tabTriggerClass =
  "h-auto flex-none px-1 pb-3 pt-1.5 text-sm font-medium group-data-horizontal/tabs:after:-bottom-px data-active:text-primary data-active:after:bg-primary";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5 text-sm sm:flex-row sm:gap-4">
      <span className="w-32 shrink-0 text-muted-foreground">{label}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, conversations, teamMembers] = await Promise.all([
    getProject(id),
    getConversations(),
    getTeamMembers(),
  ]);
  if (!project) notFound();

  const open = project.status !== "Completed";
  const descriptionParagraphs = project.description.split(/(?<=\.)\s+/);
  const projectConversations = conversations.filter((c) =>
    project.activity.some(
      (a) => a.actor === c.name || a.action.includes(c.name),
    ),
  );
  const extraActivities = Math.max(project.activity.length - 3, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Projects
      </Link>

      {/* Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-5 lg:flex-row">
            <Image
              src={project.image}
              alt={project.name}
              width={200}
              height={150}
              className="aspect-[4/3] w-full shrink-0 rounded-xl object-cover lg:w-40"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight">
                  {project.name}
                </h1>
                <Badge
                  variant="secondary"
                  className={cn(
                    "rounded-full",
                    open
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-slate-100 text-slate-600",
                  )}
                >
                  {open ? "Open" : "Completed"}
                </Badge>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  <MapPin className="size-3.5" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  <Calendar className="size-3.5" />
                  {project.timeline}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap content-start gap-2 lg:w-40 lg:flex-col">
              <Button className="lg:w-full">
                <Pencil className="size-4" />
                Edit Project
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="lg:w-full">
                    More Actions
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>
                    <Share2 className="size-4" />
                    Share Project
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="size-4" />
                    Duplicate Project
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Archive className="size-4" />
                    Close Project
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <Trash2 className="size-4" />
                    Delete Project
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t pt-5 md:grid-cols-4">
            {(
              [
                ["Project Type", project.type],
                ["Budget", project.budget],
                ["Proposals", `${project.proposals} Received`],
                ["Created by", "—"],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Main */}
        <Tabs defaultValue="overview" className="min-w-0">
          <TabsList
            variant="line"
            className="w-full justify-start gap-5 overflow-x-auto rounded-none border-b p-0 group-data-horizontal/tabs:h-auto"
          >
            <TabsTrigger value="overview" className={tabTriggerClass}>
              Overview
            </TabsTrigger>
            <TabsTrigger value="proposals" className={tabTriggerClass}>
              Proposals ({project.proposals})
            </TabsTrigger>
            <TabsTrigger value="messages" className={tabTriggerClass}>
              Messages
            </TabsTrigger>
            <TabsTrigger value="files" className={tabTriggerClass}>
              Files ({project.files.length})
            </TabsTrigger>
            <TabsTrigger value="activity" className={tabTriggerClass}>
              Activity
            </TabsTrigger>
            <TabsTrigger value="team" className={tabTriggerClass}>
              Team
            </TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="mt-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Left column */}
                  <div className="space-y-5">
                    <DetailRow label="Timeline">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                        {project.timeline}
                      </span>
                    </DetailRow>
                    <DetailRow label="Budget Range">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                        {project.budget}
                      </span>
                    </DetailRow>
                    <DetailRow label="Trade Needed">
                      <div className="flex flex-wrap gap-1.5">
                        {project.trades.map((trade) => (
                          <Badge
                            key={trade}
                            variant="secondary"
                            className="rounded-md bg-muted font-normal text-foreground"
                          >
                            {trade}
                          </Badge>
                        ))}
                      </div>
                    </DetailRow>
                    <div className="space-y-2 pt-1">
                      <h3 className="text-sm font-semibold">
                        Project Description
                      </h3>
                      {descriptionParagraphs.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-sm leading-relaxed text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                  {/* Right column */}
                  <div className="space-y-6 border-t pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="text-sm font-semibold">Project Status</p>
                      <StatusStepper
                        className="mt-4"
                        currentStep={project.statusStep}
                        sublabels={{
                          Posted: project.posted,
                          Proposals: `${project.proposals} Received`,
                        }}
                      />
                    </div>
                    <dl className="space-y-4 border-t pt-5 text-sm">
                      <div className="flex items-center gap-4">
                        <dt className="w-32 shrink-0 text-muted-foreground">
                          Visibility
                        </dt>
                        <dd className="flex items-center gap-1.5 font-medium">
                          <Globe className="size-3.5 text-muted-foreground" />
                          {project.visibility}
                        </dd>
                      </div>
                      <div className="flex items-center gap-4">
                        <dt className="w-32 shrink-0 text-muted-foreground">
                          Project ID
                        </dt>
                        <dd className="font-medium">
                          {projectRef(project.posted, project.id)}
                        </dd>
                      </div>
                      <div className="flex items-center gap-4">
                        <dt className="w-32 shrink-0 text-muted-foreground">
                          Last Updated
                        </dt>
                        <dd className="font-medium">{project.updated}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">
                  Project Documents ({project.files.length})
                </CardTitle>
                <span className="text-sm font-medium text-primary">
                  View All
                </span>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {project.files.map((file) => (
                    <FileCard
                      key={file.name}
                      name={file.name}
                      type={file.type}
                      size={file.size}
                      uploaded={project.posted}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Proposals */}
          <TabsContent value="proposals" className="mt-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Proposals ({project.proposals})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(
                    [
                      ["Total", project.proposalsSummary.total, "text-foreground"],
                      [
                        "Shortlisted",
                        project.proposalsSummary.shortlisted,
                        "text-emerald-600",
                      ],
                      [
                        "Pending Review",
                        project.proposalsSummary.pending,
                        "text-blue-600",
                      ],
                      [
                        "Declined",
                        project.proposalsSummary.declined,
                        "text-rose-600",
                      ],
                    ] as const
                  ).map(([label, value, color]) => (
                    <div key={label} className="rounded-xl border p-4">
                      <p className={cn("text-2xl font-bold", color)}>{value}</p>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-12 text-center">
                  <FileText className="size-8 text-muted-foreground" />
                  <div>
                    <p className="font-medium">
                      {project.proposals} proposals received
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      The full proposal review workflow ships in the
                      marketplace milestone.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages" className="mt-5">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Project Messages</CardTitle>
                <Link
                  href="/messages"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Open Inbox
                </Link>
              </CardHeader>
              <CardContent className="space-y-1">
                {projectConversations.length > 0 ? (
                  projectConversations.map((conversation) => (
                    <Link
                      key={conversation.id}
                      href="/messages"
                      className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted/60"
                    >
                      <div className="relative shrink-0">
                        <Avatar className="size-10">
                          <AvatarFallback
                            className={cn("text-xs font-bold", conversation.tint)}
                          >
                            {conversation.initials}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.online && (
                          <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background bg-emerald-500" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={cn(
                              "truncate text-sm",
                              conversation.unread > 0
                                ? "font-semibold"
                                : "font-medium",
                            )}
                          >
                            {conversation.name}
                          </p>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {conversation.time}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {conversation.lastMessage}
                        </p>
                      </div>
                      {conversation.unread > 0 && (
                        <span className="mt-1.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </Link>
                  ))
                ) : (
                  <div className="flex flex-col items-center gap-3 py-12 text-center">
                    <MessageSquare className="size-8 text-muted-foreground" />
                    <p className="font-medium">
                      No messages for this project yet
                    </p>
                    <Button variant="outline" className="rounded-full" asChild>
                      <Link href="/messages">Go to Messages</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Files */}
          <TabsContent value="files" className="mt-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Files ({project.files.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {project.files.map((file) => (
                    <FileCard
                      key={file.name}
                      name={file.name}
                      type={file.type}
                      size={file.size}
                      uploaded={project.posted}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity */}
          <TabsContent value="activity" className="mt-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {project.activity.map((event, i) => (
                  <ActivityItem
                    key={i}
                    actor={event.actor}
                    action={event.action}
                    time={event.time}
                    index={i}
                  />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team */}
          <TabsContent value="team" className="mt-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Team ({teamMembers.length})
                </CardTitle>
                <CardDescription>
                  Workspace members and their access to this project.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Project Access
                      </TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamMembers.map((member) => (
                      <TableRow key={member.email}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="size-9">
                              <AvatarFallback
                                className={cn("text-xs font-bold", member.tint)}
                              >
                                {member.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {member.name}
                              </p>
                              <p className="truncate text-xs text-muted-foreground">
                                {member.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={cn("rounded-full", member.roleTint)}
                          >
                            {member.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                          {roleAccess[member.role] ?? "View only"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "rounded-full",
                              memberStatusTints[member.status] ??
                                "bg-slate-100 text-slate-600",
                            )}
                          >
                            {member.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="mt-4 text-xs text-muted-foreground">
                  Roles and invitations are managed in Settings → Team.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Project Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressDonut
                percent={project.progress.percent}
                completed={project.progress.completed}
                inProgress={project.progress.inProgress}
                pending={project.progress.pending}
                overdue={project.progress.overdue}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Proposals Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Total Proposals</dt>
                  <dd className="font-semibold">
                    {project.proposalsSummary.total}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Shortlisted</dt>
                  <dd className="font-semibold">
                    {project.proposalsSummary.shortlisted}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Declined</dt>
                  <dd className="font-semibold">
                    {project.proposalsSummary.declined}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Pending Review</dt>
                  <dd>
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-blue-50 font-semibold text-blue-700"
                    >
                      {project.proposalsSummary.pending}
                    </Badge>
                  </dd>
                </div>
              </dl>
              <Button variant="outline" className="mt-4 w-full rounded-full">
                View All Proposals
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.activity.slice(0, 3).map((event, i) => (
                <ActivityItem
                  key={i}
                  actor={event.actor}
                  action={event.action}
                  time={event.time}
                  index={i}
                />
              ))}
              {extraActivities > 0 && (
                <p className="text-sm font-medium text-primary">
                  + {extraActivities} more{" "}
                  {extraActivities === 1 ? "activity" : "activities"}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
