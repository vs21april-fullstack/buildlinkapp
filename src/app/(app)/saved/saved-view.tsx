"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Bell,
  Bookmark,
  Briefcase,
  Search,
  Users,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Contractor } from "@/lib/types";
import type { SavedData } from "@/lib/data";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Local display data                                                  */
/* ------------------------------------------------------------------ */

type SavedFilter = "all" | "projects" | "contractors" | "searches";

type RecentlySavedItem = {
  type: "Project" | "Contractor" | "Search";
  name: string;
  date: string;
  href: string;
};

const recentlySaved: RecentlySavedItem[] = [
  {
    type: "Project",
    name: "Office Building Build-Out",
    date: "Apr 10, 2026",
    href: "/projects/office-building-build-out",
  },
  {
    type: "Contractor",
    name: "Elite Electrical Services",
    date: "Apr 9, 2026",
    href: "/contractors/elite-electrical",
  },
  {
    type: "Search",
    name: "Commercial projects in Austin, TX",
    date: "Apr 9, 2026",
    href: "/contractors",
  },
  {
    type: "Project",
    name: "Retail Center Renovation",
    date: "Apr 9, 2026",
    href: "/projects/retail-store-remodel",
  },
  {
    type: "Contractor",
    name: "Precision Painting Co.",
    date: "Apr 7, 2026",
    href: "/contractors/precision-painting",
  },
];

const MAX_VISIBLE_TRADES = 3;

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function BookmarkButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const [saved, setSaved] = useState(true);
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("size-8", className)}
      aria-label={saved ? `Remove ${label} from saved` : `Save ${label}`}
      aria-pressed={saved}
      onClick={() => setSaved((s) => !s)}
    >
      <Bookmark
        className={cn(
          "size-4 transition-colors",
          saved ? "fill-primary text-primary" : "text-muted-foreground",
        )}
      />
    </Button>
  );
}

function SavedOn({ date }: { date: string }) {
  return (
    <div className="text-right text-xs text-muted-foreground">
      <p>Saved on</p>
      <p className="mt-0.5 font-medium text-foreground">{date}</p>
    </div>
  );
}

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <CardHeader>
      <CardTitle className="text-base font-semibold">{title}</CardTitle>
      <CardAction>
        <Link
          href={href}
          className="text-sm font-medium text-primary hover:underline"
        >
          View All
        </Link>
      </CardAction>
    </CardHeader>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function SavedProjectsCard({
  savedProjects,
  projectImages,
}: {
  savedProjects: SavedData["savedProjects"];
  projectImages: Record<string, string>;
}) {
  return (
    <Card>
      <SectionHeader title="Saved Projects" href="/projects" />
      <CardContent className="divide-y">
        {savedProjects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row"
          >
            <Link href={`/projects/${project.id}`} className="shrink-0">
              <Image
                src={projectImages[project.id]}
                alt={project.name}
                width={240}
                height={170}
                className="h-20 w-28 rounded-lg object-cover"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/projects/${project.id}`}
                className="font-semibold hover:text-primary hover:underline"
              >
                {project.name}
              </Link>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {project.location} · {project.type}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Budget:{" "}
                <span className="font-medium text-foreground">
                  {project.budget}
                </span>{" "}
                · Posted {project.posted}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {project.trades.slice(0, MAX_VISIBLE_TRADES).map((trade) => (
                  <Badge
                    key={trade}
                    variant="secondary"
                    className="rounded-full font-normal"
                  >
                    {trade}
                  </Badge>
                ))}
                {project.trades.length > MAX_VISIBLE_TRADES && (
                  <span className="text-xs font-medium text-primary">
                    +{project.trades.length - MAX_VISIBLE_TRADES} more
                  </span>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-2 sm:flex-col sm:items-end sm:justify-start">
              <SavedOn date={project.saved} />
              <BookmarkButton label={project.name} className="-mr-1.5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SavedContractorsCard({
  contractors,
}: {
  contractors: Array<Contractor & { savedOn: string }>;
}) {
  return (
    <Card>
      <SectionHeader title="Saved Contractors" href="/contractors" />
      <CardContent className="divide-y">
        {contractors.map((contractor) => (
          <div
            key={contractor.id}
            className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-center lg:gap-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar className="size-12 rounded-xl">
                <AvatarFallback
                  className={cn("rounded-xl text-sm font-bold", contractor.tint)}
                >
                  {contractor.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <span className="flex items-center gap-1.5">
                  <Link
                    href={`/contractors/${contractor.id}`}
                    className="truncate font-semibold hover:text-primary hover:underline"
                  >
                    {contractor.name}
                  </Link>
                  {contractor.verified && (
                    <BadgeCheck className="size-4 shrink-0 fill-primary text-white" />
                  )}
                </span>
                <p className="mt-0.5 truncate text-sm text-muted-foreground">
                  {contractor.trades.join(", ")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 lg:w-36 lg:shrink-0 lg:flex-col lg:items-start lg:gap-0.5">
              <span className="flex items-center gap-1.5">
                <span className="font-semibold">{contractor.rating}</span>
                <StarRating rating={contractor.rating} size="size-3.5" />
              </span>
              <span className="text-xs text-muted-foreground">
                ({contractor.reviewCount} reviews)
              </span>
            </div>
            <p className="text-sm text-muted-foreground lg:w-24 lg:shrink-0">
              {contractor.location}
            </p>
            <div className="flex shrink-0 items-center justify-between gap-2 lg:flex-col lg:items-end lg:justify-start">
              <SavedOn date={contractor.savedOn} />
              <BookmarkButton label={contractor.name} className="-mr-1.5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SavedSearchesCard({
  savedSearches,
}: {
  savedSearches: SavedData["savedSearches"];
}) {
  return (
    <Card>
      <SectionHeader title="Saved Searches" href="/contractors" />
      <CardContent className="divide-y">
        {savedSearches.map((search) => (
          <div
            key={search.id}
            className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
              <Search className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                href="/contractors"
                className="block truncate text-sm font-medium hover:text-primary hover:underline"
              >
                {search.query}
              </Link>
              <p className="mt-0.5 text-xs font-medium text-primary">
                {search.newMatches} new matches
              </p>
            </div>
            <BookmarkButton label={search.query} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function RecentlySavedCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Recently Saved
        </CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {recentlySaved.map((item) => (
          <Link
            key={`${item.type}-${item.name}`}
            href={item.href}
            className="group flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                {item.type}
              </p>
              <p className="truncate text-sm font-medium group-hover:text-primary">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {item.date}
              </p>
            </div>
            <Bookmark className="mt-1 size-4 shrink-0 fill-primary text-primary" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}

function NotificationsPromoCard() {
  return (
    <Card className="border-primary/20 bg-accent/40 ring-primary/20">
      <CardContent className="flex flex-col items-start gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary ring-1 ring-primary/30">
          <Bell className="size-5" />
        </span>
        <div>
          <p className="font-semibold">Never miss a match</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Turn on notifications to be alerted when new projects match your
            saved searches.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border-primary/40 bg-background text-primary hover:bg-accent hover:text-primary"
          asChild
        >
          <Link href="/settings">Manage Notifications</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Page view                                                           */
/* ------------------------------------------------------------------ */

export function SavedView({
  savedData,
  allContractors,
  projectImages,
}: {
  savedData: SavedData;
  allContractors: Contractor[];
  projectImages: Record<string, string>;
}) {
  const [filter, setFilter] = useState<SavedFilter>("all");

  const { savedProjects, savedContractors: savedContractorItems, savedSearches } = savedData;

  const savedContractorRows = savedContractorItems
    .map((saved) => {
      const full = allContractors.find((c) => c.id === saved.id);
      return full ? { ...full, savedOn: saved.savedOn ?? "" } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const filterTabs = [
    { key: "all" as const, label: "All Saved", icon: Bookmark },
    { key: "projects" as const, label: `Projects (${savedProjects.length})`, icon: Briefcase },
    { key: "contractors" as const, label: `Contractors (${savedContractorRows.length})`, icon: Users },
    { key: "searches" as const, label: `Searches (${savedSearches.length})`, icon: Search },
  ];

  const showProjects = filter === "all" || filter === "projects";
  const showContractors = filter === "all" || filter === "contractors";
  const showSearchesInMain = filter === "searches";

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Saved</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View and manage your saved projects, contractors, and searches.
        </p>
      </div>

      {/* Filter pills */}
      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-card p-1 ring-1 ring-foreground/10">
        {filterTabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <tab.icon className="size-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-6">
          {showProjects && <SavedProjectsCard savedProjects={savedProjects} projectImages={projectImages} />}
          {showContractors && <SavedContractorsCard contractors={savedContractorRows} />}
          {showSearchesInMain && <SavedSearchesCard savedSearches={savedSearches} />}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {!showSearchesInMain && <SavedSearchesCard savedSearches={savedSearches} />}
          <RecentlySavedCard />
          <NotificationsPromoCard />
        </div>
      </div>
    </div>
  );
}
