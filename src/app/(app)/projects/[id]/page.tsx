import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Check,
  DollarSign,
  Download,
  FileText,
  MapPin,
  MoreHorizontal,
  Pencil,
  User,
} from "lucide-react";

import { ProgressDonut } from "@/components/app/progress-donut";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { currentUser, projects } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return { title: project?.name ?? "Project" };
}

const statusSteps = ["Posted", "Proposals", "Under Review", "Hired"];

const fileTints: Record<string, string> = {
  PDF: "bg-rose-50 text-rose-600",
  DWG: "bg-blue-50 text-blue-600",
  XLSX: "bg-emerald-50 text-emerald-600",
  DOCX: "bg-sky-50 text-sky-600",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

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
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <Image
              src={project.image}
              alt={project.name}
              width={180}
              height={120}
              className="aspect-[3/2] w-full rounded-xl object-cover lg:w-44"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  {project.name}
                </h1>
                <Badge variant="secondary" className="rounded-full bg-blue-50 text-blue-700">
                  {project.type}
                </Badge>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" />
                  {project.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {project.timeline}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="size-3.5" />
                  {project.budget}
                </span>
                <span className="flex items-center gap-1">
                  <User className="size-3.5" />
                  Created by {currentUser.name}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button>
                <Pencil className="size-4" />
                Edit Project
              </Button>
              <Button variant="outline" size="icon" aria-label="More actions">
                <MoreHorizontal className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main */}
        <Tabs defaultValue="overview">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="proposals">
              Proposals ({project.proposals})
            </TabsTrigger>
            <TabsTrigger value="files">Files ({project.files.length})</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-6">
            {/* Status stepper */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Project Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  {statusSteps.map((label, i) => {
                    const stepNumber = i + 1;
                    const done = stepNumber < project.statusStep;
                    const active = stepNumber === project.statusStep;
                    return (
                      <div key={label} className="flex flex-1 items-center gap-2">
                        <div className="flex flex-col items-center gap-1.5">
                          <span
                            className={cn(
                              "flex size-8 items-center justify-center rounded-full text-xs font-bold",
                              done
                                ? "bg-emerald-500 text-white"
                                : active
                                  ? "bg-primary text-white"
                                  : "bg-muted text-muted-foreground",
                            )}
                          >
                            {done ? <Check className="size-4" /> : stepNumber}
                          </span>
                          <span
                            className={cn(
                              "text-xs font-medium",
                              done || active
                                ? "text-foreground"
                                : "text-muted-foreground",
                            )}
                          >
                            {label}
                          </span>
                        </div>
                        {i < statusSteps.length - 1 && (
                          <span
                            className={cn(
                              "mb-5 h-0.5 flex-1 rounded-full",
                              done ? "bg-emerald-500" : "bg-border",
                            )}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                <dl className="mt-6 grid gap-3 border-t pt-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-muted-foreground">Visibility</dt>
                    <dd className="font-medium">{project.visibility}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Posted</dt>
                    <dd className="font-medium">{project.posted}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Last Updated</dt>
                    <dd className="font-medium">{project.updated}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Project Description</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.trades.map((trade) => (
                    <Badge key={trade} variant="outline" className="rounded-full font-normal">
                      {trade}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Project Documents ({project.files.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.files.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-3 rounded-xl border p-3"
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-lg text-[10px] font-bold",
                        fileTints[file.type] ?? "bg-muted text-muted-foreground",
                      )}
                    >
                      {file.type}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                    </div>
                    <Button variant="ghost" size="icon" aria-label={`Download ${file.name}`}>
                      <Download className="size-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proposals" className="mt-4">
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                <FileText className="size-8 text-muted-foreground" />
                <div>
                  <p className="font-medium">
                    {project.proposals} proposals received
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The full proposal review workflow ships in the marketplace
                    milestone.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="files" className="mt-4">
            <Card>
              <CardContent className="space-y-2 p-6">
                {project.files.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-3 rounded-xl border p-3"
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-lg text-[10px] font-bold",
                        fileTints[file.type] ?? "bg-muted text-muted-foreground",
                      )}
                    >
                      {file.type}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                    </div>
                    <Button variant="ghost" size="icon" aria-label={`Download ${file.name}`}>
                      <Download className="size-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="mt-4">
            <Card>
              <CardContent className="p-6">
                <ol className="space-y-5">
                  {project.activity.map((event, i) => (
                    <li key={i} className="flex gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-accent text-xs font-bold text-primary">
                          {event.actor
                            .split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm">
                          <span className="font-medium">{event.actor}</span>{" "}
                          {event.action}
                        </p>
                        <p className="text-xs text-muted-foreground">{event.time}</p>
                      </div>
                    </li>
                  ))}
                </ol>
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
                {(
                  [
                    ["Total Proposals", project.proposalsSummary.total],
                    ["Shortlisted", project.proposalsSummary.shortlisted],
                    ["Declined", project.proposalsSummary.declined],
                    ["Pending Review", project.proposalsSummary.pending],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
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
                <div key={i} className="text-sm">
                  <p>
                    <span className="font-medium">{event.actor}</span>{" "}
                    <span className="text-muted-foreground">{event.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{event.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
