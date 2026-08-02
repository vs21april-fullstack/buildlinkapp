import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  CheckCircle2,
  Eye,
  FileText,
  Home,
  MapPin,
  Pencil,
  Plus,
  Star,
  Users,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCurrentProfile, getDashboardStats, getReviews } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = { title: "My Profile" };

/* Local display data not present in mock-data ---------------------- */

type RecentProject = {
  title: string;
  location: string;
  value: string;
  status: "Completed" | "In Progress";
  image: string;
};

const recentProjects: RecentProject[] = [
  {
    title: "Retail Center Foundation",
    location: "Frisco, TX",
    value: "$125,000",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&auto=format&fit=crop",
  },
  {
    title: "Warehouse Framing",
    location: "Dallas, TX",
    value: "$320,000",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&auto=format&fit=crop",
  },
  {
    title: "Parking Lot Concrete",
    location: "Plano, TX",
    value: "$85,000",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?w=400&auto=format&fit=crop",
  },
];

const statMeta: Record<string, { icon: LucideIcon; sub?: string }> = {
  "Profile Views": { icon: Eye, sub: "This month" },
  "Project Proposals": { icon: FileText, sub: "This month" },
  "Active Projects": { icon: Briefcase },
  "Completed Projects": { icon: CheckCircle2 },
  "Average Rating": { icon: Star },
};

const profileTabs = [
  { value: "overview", label: "Overview" },
  { value: "business-information", label: "Business Information" },
  { value: "services", label: "Services" },
  { value: "portfolio", label: "Portfolio" },
  { value: "reviews", label: "Reviews" },
  { value: "documents", label: "Documents" },
  { value: "settings", label: "Settings" },
];

/* Sub-components ---------------------------------------------------- */

function ProBuildLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center rounded-2xl border bg-white p-3 shadow-xs",
        className,
      )}
    >
      <Home className="size-6 text-navy" strokeWidth={2.4} />
      <p className="mt-1 text-center text-lg font-black leading-[0.95] tracking-tight text-navy">
        PRO
        <span className="block">BUILD</span>
      </p>
      <span className="mt-1.5 border-t border-navy/30 pt-1 text-[7px] font-bold uppercase tracking-[0.3em] text-navy">
        Solutions
      </span>
    </div>
  );
}

function VerifiedCheck({ className }: { className?: string }) {
  return (
    <CheckCircle2 className={cn("size-4 shrink-0 fill-emerald-500 text-white", className)} />
  );
}

/* Page --------------------------------------------------------------- */

export default async function ProfilePage() {
  const [profile, reviews, dashStats] = await Promise.all([
    getCurrentProfile(),
    getReviews(),
    getDashboardStats(),
  ]);

  const company = profile?.company || "My Company";
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "—";
  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;
  const totalReviews = reviews.length;

  const statistics = [
    { label: "Profile Views", value: "—" },
    { label: "Project Proposals", value: String(dashStats.proposalsReceived) },
    { label: "Active Projects", value: String(dashStats.activeProjects) },
    { label: "Completed Projects", value: String(dashStats.completedJobs) },
    { label: "Average Rating", value: avgRating > 0 ? avgRating.toFixed(1) : "—" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your business profile and account settings.
          </p>
        </div>
        <Button className="shrink-0">
          <Pencil className="size-4" />
          Edit Profile
        </Button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-6">
          {/* Header card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <ProBuildLogo className="size-28" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold">{company}</h2>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {profile?.accountType || ""}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-4">
                {(
                  [
                    ["Licensed", false],
                    ["Insured", false],
                    ["Bonded", false],
                  ] as const
                )
                  .filter(([, ok]) => ok)
                  .map(([label]) => (
                    <span
                      key={label}
                      className="flex items-center gap-1.5 text-sm font-medium"
                    >
                      <VerifiedCheck />
                      {label}
                    </span>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="overview">
            <TabsList
              variant="line"
              className="h-auto! w-full justify-start gap-6 overflow-x-auto rounded-none border-b bg-transparent p-0"
            >
              {profileTabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="h-auto flex-none rounded-none px-0 pt-0 pb-2.5 after:bottom-0 after:h-0.5 after:bg-primary data-active:text-primary"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="overview" className="mt-4 space-y-6">
              {/* About My Business */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">About My Business</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Complete your profile to add a business description.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4 border-primary/40 text-primary hover:bg-accent hover:text-primary"
                  >
                    View Full Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Services</CardTitle>
                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Manage
                  </button>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {([] as string[]).map((service) => (
                      <li key={service} className="flex items-center gap-2.5 text-sm">
                        <VerifiedCheck />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-4 flex w-full items-center gap-1.5 border-t pt-3.5 text-sm font-medium text-primary hover:underline"
                  >
                    <Plus className="size-4" />
                    Add Service
                  </button>
                </CardContent>
              </Card>

              {/* Recent Reviews */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Recent Reviews</CardTitle>
                  <Link
                    href="/reviews"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View All
                  </Link>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-extrabold">
                      {avgRating}
                    </span>
                    <StarRating rating={avgRating} />
                    <span className="text-sm text-muted-foreground">
                      ({totalReviews} reviews)
                    </span>
                  </div>
                  <div className="space-y-4">
                    {reviews.slice(0, 3).map((review) => (
                      <div key={review.id} className="flex gap-3">
                        <Avatar className="size-9 shrink-0">
                          <AvatarFallback
                            className={cn("text-xs font-bold", review.tint)}
                          >
                            {review.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <p className="text-sm font-semibold">{review.author}</p>
                            <StarRating rating={review.rating} size="size-3.5" />
                            <span className="text-xs text-muted-foreground">
                              · {review.date}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                            {review.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Projects */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Recent Projects</CardTitle>
                  <Link
                    href="/projects"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View All
                  </Link>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentProjects.map((project) => (
                    <div
                      key={project.title}
                      className="flex items-center gap-4 rounded-xl border p-3 transition-colors hover:bg-muted/40"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={120}
                        height={84}
                        className="h-16 w-22 shrink-0 rounded-lg border object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {project.title}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {project.location} · {project.value}
                        </p>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "mt-1.5 rounded-full",
                            project.status === "Completed"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-blue-50 text-blue-600",
                          )}
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {profileTabs.slice(1).map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-4">
                <Card>
                  <CardContent className="py-16 text-center">
                    <p className="font-semibold">{tab.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      This section of your profile is coming soon.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Member since / completeness */}
          <Card>
            <CardContent className="space-y-4 p-5">
              <div>
                <p className="text-xs text-muted-foreground">Member Since</p>
                <p className="mt-1 font-semibold">{memberSince}</p>
              </div>
              <div className="border-t pt-4">
                <p className="text-xs text-muted-foreground">
                  Profile Completeness
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-600">
                  78% Complete
                </p>
                <Progress
                  value={78}
                  className="mt-2 h-2 [&_[data-slot=progress-indicator]]:bg-emerald-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Profile statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Profile Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                {statistics.map((stat) => {
                  const meta = statMeta[stat.label];
                  const StatIcon = meta?.icon ?? Star;
                  return (
                    <div key={stat.label} className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/40 text-muted-foreground">
                        <StatIcon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <dt className="text-sm font-medium">{stat.label}</dt>
                        {stat.label === "Average Rating" ? (
                          <dd className="mt-0.5 flex items-center gap-1.5">
                            <StarRating rating={avgRating} size="size-3" />
                            <span className="text-xs text-muted-foreground">
                              ({totalReviews} reviews)
                            </span>
                          </dd>
                        ) : (
                          meta?.sub && (
                            <dd className="text-xs text-muted-foreground">
                              {meta.sub}
                            </dd>
                          )
                        )}
                      </div>
                      <span className="shrink-0 text-lg font-extrabold">
                        {stat.value}
                      </span>
                    </div>
                  );
                })}
              </dl>
              <Button
                variant="outline"
                className="mt-5 w-full border-primary/40 text-primary hover:bg-accent hover:text-primary"
              >
                View All Statistics
              </Button>
            </CardContent>
          </Card>

          {/* Grow Your Business promo */}
          <Card className="border-primary/20 bg-gradient-to-br from-blue-50 to-accent/50">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-white text-primary">
                  <Users className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">Grow Your Business</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Complete your profile and add more photos to get noticed by
                    more contractors.
                  </p>
                  <Button size="sm" className="mt-3.5">
                    Add Photos
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
