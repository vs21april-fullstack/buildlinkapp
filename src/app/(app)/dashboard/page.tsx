import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Hammer,
  MapPin,
  Plus,
  Star,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  getContractors,
  getConversations,
  getCurrentProfile,
  getDashboardStats,
  getProjects,
  getSavedData,
} from "@/lib/data";

export const metadata = {
  title: "Dashboard",
};

const statStyles = {
  active: { icon: Briefcase, tint: "bg-blue-50 text-blue-600" },
  proposals: { icon: FileText, tint: "bg-orange-50 text-orange-600" },
  ongoing: { icon: Hammer, tint: "bg-violet-50 text-violet-600" },
  completed: { icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600" },
} as const;

function SectionLink({ href, label = "View All" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-primary hover:underline"
    >
      {label}
    </Link>
  );
}

export default async function DashboardPage() {
  const [allProjects, allConversations, savedData, allContractors, profile, stats] =
    await Promise.all([
      getProjects(),
      getConversations(),
      getSavedData(),
      getContractors(),
      getCurrentProfile(),
      getDashboardStats(),
    ]);

  const recentProjects = allProjects.slice(0, 3).map((p) => ({
    id: p.id,
    name: p.name,
    location: p.location,
    trades: p.trades,
    status: p.status === "Proposals" ? "Proposals" : "Active",
    updated: p.updated,
  }));

  const messages = allConversations.slice(0, 4).map((c) => ({
    id: c.id,
    sender: c.name,
    initials: c.initials,
    tint: c.tint,
    preview: c.lastMessage,
    time: c.time,
    unread: c.unread > 0,
  }));

  const savedContractors = savedData.savedContractors;

  const recommendedContractors = allContractors.slice(0, 3).map((c) => ({
    id: c.id,
    name: c.name,
    trade: c.trades.join(", "),
    initials: c.initials,
    tint: c.tint,
    rating: c.rating,
    reviews: c.reviewCount,
  }));

  const contractorHref = (id: string) =>
    allContractors.some((c) => c.id === id)
      ? `/contractors/${id}`
      : "/contractors";

  const firstName = profile?.fullName?.split(" ")[0] || "there";

  const statCards = [
    {
      key: "active" as const,
      value: stats.activeProjects,
      label: "Active Projects",
      href: "/projects",
      linkLabel: "View Projects",
    },
    {
      key: "proposals" as const,
      value: stats.proposalsReceived,
      label: "Proposals Received",
      href: "/projects",
      linkLabel: "Review Proposals",
    },
    {
      key: "ongoing" as const,
      value: stats.ongoingJobs,
      label: "Ongoing Jobs",
      href: "/projects",
      linkLabel: "Track Progress",
    },
    {
      key: "completed" as const,
      value: stats.completedJobs,
      label: "Completed Jobs",
      href: "/projects",
      linkLabel: "View History",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, {firstName}!
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening with your projects.
          </p>
        </div>
        <Button className="rounded-full" asChild>
          <Link href="/projects/new">
            <Plus className="size-4" />
            Post a Project
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const style = statStyles[stat.key];
          return (
            <Card key={stat.key} className="transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl",
                      style.tint,
                    )}
                  >
                    <style.icon className="size-5" />
                  </span>
                </div>
                <Link
                  href={stat.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {stat.linkLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          {/* Recent Projects */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Recent Projects</CardTitle>
              <SectionLink href="/projects" />
            </CardHeader>
            <CardContent className="space-y-1">
              {recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-muted/60"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Briefcase className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{project.name}</p>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3" />
                      {project.location}
                      <span className="hidden truncate sm:inline">
                        · {project.trades.join(", ")}
                      </span>
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge
                      variant="secondary"
                      className={cn(
                        "rounded-full",
                        project.status === "Active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-orange-50 text-orange-600",
                      )}
                    >
                      {project.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {project.updated}
                    </span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Saved Contractors */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Saved Contractors</CardTitle>
              <SectionLink href="/saved" />
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {savedContractors.map((contractor) => (
                  <Link
                    key={contractor.id}
                    href={contractorHref(contractor.id)}
                    className="flex items-center gap-3 rounded-xl border p-3 transition-all hover:border-primary/40 hover:shadow-sm"
                  >
                    <Avatar className="size-10">
                      <AvatarFallback
                        className={cn("text-xs font-bold", contractor.tint)}
                      >
                        {contractor.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {contractor.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {contractor.trade}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold">
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                      {contractor.rating}
                    </span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Messages */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Messages</CardTitle>
              <SectionLink href="/messages" />
            </CardHeader>
            <CardContent className="space-y-1">
              {messages.map((message) => (
                <Link
                  key={message.id}
                  href="/messages"
                  className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted/60"
                >
                  <Avatar className="size-9">
                    <AvatarFallback
                      className={cn("text-xs font-bold", message.tint)}
                    >
                      {message.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={cn(
                          "truncate text-sm",
                          message.unread ? "font-semibold" : "font-medium",
                        )}
                      >
                        {message.sender}
                      </p>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {message.time}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                      {message.preview}
                    </p>
                  </div>
                  {message.unread && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Recommended Contractors */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">
                Recommended Contractors
              </CardTitle>
              <SectionLink href="/contractors" />
            </CardHeader>
            <CardContent className="space-y-3">
              {recommendedContractors.map((contractor) => (
                <div
                  key={contractor.id}
                  className="flex items-center gap-3 rounded-xl border p-3"
                >
                  <Avatar className="size-10">
                    <AvatarFallback
                      className={cn("text-xs font-bold", contractor.tint)}
                    >
                      {contractor.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {contractor.name}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                      {contractor.rating} ({contractor.reviews}) ·{" "}
                      {contractor.trade}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                    asChild
                  >
                    <Link href={contractorHref(contractor.id)}>View</Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
