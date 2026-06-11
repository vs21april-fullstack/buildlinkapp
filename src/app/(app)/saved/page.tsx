import Link from "next/link";
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  DollarSign,
  MapPin,
  Search,
  Star,
  Trash2,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  contractors,
  savedProjects,
  savedSearches,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Saved" };

const savedContractorIds = ["probuild-solutions", "elite-electrical", "precision-painting"];

function SavedProjectsList() {
  return (
    <div className="space-y-3">
      {savedProjects.map((project) => (
        <Card key={project.name} className="transition-shadow hover:shadow-md">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Briefcase className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                href={`/projects/${project.id}`}
                className="font-semibold hover:text-primary hover:underline"
              >
                {project.name}
              </Link>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" />
                  {project.location} · {project.type}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="size-3.5" />
                  {project.budget}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  Posted {project.posted}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.trades.map((trade) => (
                  <Badge key={trade} variant="outline" className="rounded-full font-normal">
                    {trade}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-xs text-muted-foreground">
                Saved {project.saved}
              </span>
              <Button variant="ghost" size="icon" aria-label="Remove from saved">
                <Bookmark className="size-4 fill-primary text-primary" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SavedContractorsList() {
  const saved = contractors.filter((c) => savedContractorIds.includes(c.id));
  return (
    <div className="space-y-3">
      {saved.map((contractor) => (
        <Card key={contractor.id} className="transition-shadow hover:shadow-md">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
            <Avatar className="size-11 rounded-xl">
              <AvatarFallback className={cn("rounded-xl text-sm font-bold", contractor.tint)}>
                {contractor.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <Link
                href={`/contractors/${contractor.id}`}
                className="font-semibold hover:text-primary hover:underline"
              >
                {contractor.name}
              </Link>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">
                    {contractor.rating}
                  </span>
                  ({contractor.reviewCount})
                </span>
                {contractor.trades.join(", ")} · {contractor.location}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/messages">Message</Link>
              </Button>
              <Button variant="ghost" size="icon" aria-label="Remove from saved">
                <Bookmark className="size-4 fill-primary text-primary" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SavedSearchesList() {
  return (
    <div className="space-y-3">
      {savedSearches.map((search) => (
        <Card key={search.id} className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center gap-3 p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Search className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                href="/contractors"
                className="font-medium hover:text-primary hover:underline"
              >
                {search.query}
              </Link>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Alerts on · Daily digest
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0 rounded-full bg-emerald-50 text-emerald-700">
              {search.newMatches} new
            </Badge>
            <Button variant="ghost" size="icon" aria-label="Delete saved search">
              <Trash2 className="size-4 text-muted-foreground" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function SavedPage() {
  const totalSaved =
    savedProjects.length + savedContractorIds.length + savedSearches.length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Saved</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View and manage your saved projects, contractors, and searches.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <Tabs defaultValue="all">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="all">All Saved ({totalSaved})</TabsTrigger>
            <TabsTrigger value="projects">
              Projects ({savedProjects.length})
            </TabsTrigger>
            <TabsTrigger value="contractors">
              Contractors ({savedContractorIds.length})
            </TabsTrigger>
            <TabsTrigger value="searches">
              Searches ({savedSearches.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4 space-y-6">
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Saved Projects
              </h2>
              <SavedProjectsList />
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Saved Contractors
              </h2>
              <SavedContractorsList />
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Saved Searches
              </h2>
              <SavedSearchesList />
            </div>
          </TabsContent>

          <TabsContent value="projects" className="mt-4">
            <SavedProjectsList />
          </TabsContent>
          <TabsContent value="contractors" className="mt-4">
            <SavedContractorsList />
          </TabsContent>
          <TabsContent value="searches" className="mt-4">
            <SavedSearchesList />
          </TabsContent>
        </Tabs>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recently Saved</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {savedProjects.slice(0, 3).map((project) => (
                <div key={project.name} className="flex items-start gap-2">
                  <Bookmark className="mt-0.5 size-3.5 shrink-0 fill-primary text-primary" />
                  <div>
                    <p className="font-medium leading-tight">{project.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Saved {project.saved}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-accent/40">
            <CardContent className="p-5">
              <p className="flex items-center gap-2 font-semibold">
                <Bell className="size-4 text-primary" />
                Never miss a match
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Turn on notifications to be alerted when new projects match
                your saved searches.
              </p>
              <Button variant="outline" size="sm" className="mt-4 rounded-full" asChild>
                <Link href="/settings">Manage Notifications</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
