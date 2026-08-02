import Image from "next/image";
import Link from "next/link";
import { Calendar, DollarSign, FileText, MapPin, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjects } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Projects" };

const statusTints: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600",
  Proposals: "bg-orange-50 text-orange-600",
  "Under Review": "bg-blue-50 text-blue-600",
  Completed: "bg-slate-100 text-slate-600",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your projects and track proposals.
          </p>
        </div>
        <Button className="rounded-full" asChild>
          <Link href="/projects/new">
            <Plus className="size-4" />
            Post a Project
          </Link>
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="overflow-hidden pt-0 transition-shadow hover:shadow-md"
          >
            <Link href={`/projects/${project.id}`}>
              <Image
                src={project.image}
                alt={project.name}
                width={600}
                height={280}
                className="aspect-[2.4/1] w-full object-cover"
              />
            </Link>
            <CardContent className="space-y-3 px-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/projects/${project.id}`}
                    className="font-semibold hover:text-primary hover:underline"
                  >
                    {project.name}
                  </Link>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {project.location} · {project.type}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={cn("shrink-0 rounded-full", statusTints[project.status])}
                >
                  {project.status}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1 font-medium text-foreground">
                  <DollarSign className="size-3.5 text-muted-foreground" />
                  {project.budget}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {project.timeline}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.trades.map((trade) => (
                  <Badge key={trade} variant="outline" className="rounded-full font-normal">
                    {trade}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between border-t pt-3 text-sm">
                <span className="flex items-center gap-1.5 font-medium">
                  <FileText className="size-3.5 text-primary" />
                  {project.proposals} proposals
                </span>
                <span className="text-xs text-muted-foreground">
                  Updated {project.updated}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
