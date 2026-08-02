import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getContractor, getReviews } from "@/lib/data";
import type { Contractor, Review } from "@/lib/types";
import { cn } from "@/lib/utils";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contractor = await getContractor(id);
  return { title: contractor?.name ?? "Contractor" };
}

function PortfolioCard({
  item,
}: {
  item: Contractor["portfolio"][number];
}) {
  return (
    <div className="overflow-hidden rounded-xl border transition-shadow hover:shadow-md">
      <Image
        src={item.image}
        alt={item.title}
        width={400}
        height={300}
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="p-3">
        <p className="truncate text-sm font-semibold">{item.title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{item.trade}</p>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3 shrink-0" />
          {item.location}
        </p>
      </div>
    </div>
  );
}

function ServicesList({ services }: { services: string[] }) {
  return (
    <ul className="space-y-2.5">
      {services.map((service) => (
        <li key={service} className="flex items-center gap-2 text-sm">
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          {service}
        </li>
      ))}
    </ul>
  );
}

function ReviewSnippet({ review }: { review: Review }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarFallback className={cn("text-xs font-bold", review.tint)}>
            {review.initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-semibold">{review.author}</p>
          <p className="text-xs text-muted-foreground">{review.date}</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5">
          <StarRating rating={review.rating} size="size-3.5" />
          <span className="text-sm font-semibold">
            {review.rating.toFixed(1)}
          </span>
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {review.text}
      </p>
    </div>
  );
}

export default async function ContractorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [contractor, reviews] = await Promise.all([
    getContractor(id),
    getReviews(),
  ]);
  if (!contractor) notFound();

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => Math.round(r.rating) === stars).length,
  }));
  const totalReviews = reviews.length;

  const businessInfo: [string, string][] = [
    ["Founded", String(contractor.founded)],
    ["Team Size", contractor.teamSize],
    ["Projects Completed", contractor.projectsCompleted],
    ["Service Area", contractor.serviceArea],
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link
        href="/contractors"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Search
      </Link>

      {/* Header */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row">
          <Avatar className="size-20 shrink-0 rounded-2xl">
            <AvatarFallback
              className={cn("rounded-2xl text-xl font-bold", contractor.tint)}
            >
              {contractor.initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {contractor.name}
              </h1>
              {contractor.verified && (
                <BadgeCheck className="size-5 shrink-0 fill-primary text-white" />
              )}
            </div>
            <p className="mt-0.5 text-muted-foreground">
              {contractor.trades.join(", ")}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {contractor.location}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="size-3.5" />
                {contractor.phone}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-sm">
              <StarRating rating={contractor.rating} size="size-4" />
              <span className="font-semibold">{contractor.rating}</span>
              <span className="text-muted-foreground">
                ({contractor.reviewCount} Reviews)
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-start gap-2">
            <Button asChild>
              <Link href="/messages">
                <MessageSquare className="size-4" />
                Message
              </Link>
            </Button>
            <Button variant="outline">
              <Bookmark className="size-4" />
              Save
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main */}
        <Tabs defaultValue="overview">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="licenses">Licenses</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-6">
            {/* About + Services side by side */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">About</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {contractor.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {(
                      [
                        ["Licensed", contractor.licensed],
                        ["Insured", contractor.insured],
                        ["Bonded", contractor.bonded],
                      ] as const
                    ).map(
                      ([label, value]) =>
                        value && (
                          <span
                            key={label}
                            className="flex items-center gap-1.5 text-sm font-medium"
                          >
                            <CheckCircle2 className="size-4 text-emerald-600" />
                            {label}
                          </span>
                        ),
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <ServicesList services={contractor.services} />
                </CardContent>
              </Card>
            </div>

            {/* Recent Projects */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Recent Projects</CardTitle>
                <span className="text-sm font-medium text-primary">
                  View All
                </span>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {contractor.portfolio.map((item) => (
                    <PortfolioCard key={item.title} item={item} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Client Reviews */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Client Reviews</CardTitle>
                <span className="text-sm font-medium text-primary">
                  View All
                </span>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-extrabold tracking-tight">
                    {contractor.rating}
                  </span>
                  <div>
                    <StarRating rating={contractor.rating} />
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Based on {contractor.reviewCount} reviews
                    </p>
                  </div>
                </div>
                <Separator />
                {reviews.slice(0, 2).map((review) => (
                  <ReviewSnippet key={review.id} review={review} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">All Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {contractor.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2 text-sm"
                    >
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {contractor.portfolio.map((item) => (
                    <PortfolioCard key={item.title} item={item} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 space-y-4">
            <Card>
              <CardContent className="flex items-center gap-4 p-5">
                <span className="text-4xl font-extrabold tracking-tight">
                  {contractor.rating}
                </span>
                <div>
                  <StarRating rating={contractor.rating} />
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Based on {contractor.reviewCount} reviews
                  </p>
                </div>
              </CardContent>
            </Card>
            {reviews.slice(0, 3).map((review) => (
              <Card key={review.id}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarFallback
                        className={cn("text-xs font-bold", review.tint)}
                      >
                        {review.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold">{review.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.date}
                      </p>
                    </div>
                    <span className="ml-auto flex items-center gap-1.5">
                      <StarRating rating={review.rating} size="size-3.5" />
                      <span className="text-sm font-semibold">
                        {review.rating.toFixed(1)}
                      </span>
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {review.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="licenses" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Licenses &amp; Insurance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {contractor.licenses.map((license) => (
                  <div
                    key={license.name}
                    className="flex items-center gap-3 rounded-xl border p-4"
                  >
                    <ShieldCheck className="size-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-medium">{license.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {license.number}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="ml-auto rounded-full bg-emerald-50 text-emerald-700"
                    >
                      Verified
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  About {contractor.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {contractor.description}
                </p>
                <Separator />
                <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                  {[
                    ...businessInfo,
                    ["Phone", contractor.phone],
                    ["Email", contractor.email],
                    ["Website", contractor.website],
                    ["Hours", contractor.hours],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Contact {contractor.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4 shrink-0" /> {contractor.phone}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4 shrink-0" /> {contractor.email}
              </p>
              <p className="flex items-center gap-2">
                <Globe className="size-4 shrink-0 text-muted-foreground" />
                <span className="font-medium text-primary">
                  {contractor.website}
                </span>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4 shrink-0" /> {contractor.hours}
              </p>
              <Button className="mt-2 w-full" asChild>
                <Link href="/messages">
                  <MessageSquare className="size-4" />
                  Message
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Business Information</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                {businessInfo.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Website</dt>
                  <dd className="flex items-center gap-1 font-medium text-primary">
                    <Globe className="size-3.5 shrink-0" />
                    {contractor.website}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Licenses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Licenses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {contractor.licenses.map((license) => (
                <div key={license.name} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{license.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {license.number}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Client Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Client Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold tracking-tight">
                  {contractor.rating}
                </span>
                <div>
                  <StarRating rating={contractor.rating} />
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {contractor.reviewCount} reviews
                  </p>
                </div>
              </div>
              <div className="space-y-1.5">
                {ratingBreakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2">
                    <span className="w-3 text-xs font-medium text-muted-foreground">
                      {row.stars}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{
                          width: totalReviews > 0 ? `${Math.round((row.count / totalReviews) * 100)}%` : "0%",
                        }}
                      />
                    </div>
                    <span className="w-6 text-right text-xs text-muted-foreground">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
