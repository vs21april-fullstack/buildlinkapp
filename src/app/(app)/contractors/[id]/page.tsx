import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Building2,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { contractors, reviews } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return contractors.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contractor = contractors.find((c) => c.id === id);
  return { title: contractor?.name ?? "Contractor" };
}

export default async function ContractorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contractor = contractors.find((c) => c.id === id);
  if (!contractor) notFound();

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
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="size-20 rounded-2xl">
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
                <BadgeCheck className="size-5 text-primary" />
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
              <span className="flex items-center gap-1.5">
                <StarRating rating={contractor.rating} size="size-3.5" />
                <span className="font-semibold text-foreground">
                  {contractor.rating}
                </span>
                ({contractor.reviewCount} reviews)
              </span>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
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

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main */}
        <Tabs defaultValue="overview">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="licenses">Licenses</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">About</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {contractor.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {contractor.licensed && (
                    <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
                      <ShieldCheck className="size-3" /> Licensed
                    </Badge>
                  )}
                  {contractor.insured && (
                    <Badge variant="secondary" className="rounded-full bg-blue-50 text-blue-700">
                      <ShieldCheck className="size-3" /> Insured
                    </Badge>
                  )}
                  {contractor.bonded && (
                    <Badge variant="secondary" className="rounded-full bg-violet-50 text-violet-700">
                      <ShieldCheck className="size-3" /> Bonded
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {contractor.services.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-4 text-primary" />
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {contractor.portfolio.map((item) => (
                    <div key={item.title} className="overflow-hidden rounded-xl border">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={400}
                        height={240}
                        className="aspect-[5/3] w-full object-cover"
                      />
                      <div className="p-3">
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.trade} · {item.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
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
                    <li key={service} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-4 text-primary" />
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="mt-4">
            <Card>
              <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
                {contractor.portfolio.map((item) => (
                  <div key={item.title} className="overflow-hidden rounded-xl border">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={240}
                      className="aspect-[5/3] w-full object-cover"
                    />
                    <div className="p-3">
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.trade} · {item.location}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 space-y-4">
            {reviews.slice(0, 3).map((review) => (
              <Card key={review.id}>
                <CardContent className="p-5">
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
                      <span className="text-sm font-semibold">{review.rating.toFixed(1)}</span>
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
                <CardTitle className="text-base">Licenses & Insurance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {contractor.licenses.map((license) => (
                  <div
                    key={license.name}
                    className="flex items-center gap-3 rounded-xl border p-4"
                  >
                    <ShieldCheck className="size-5 text-emerald-600" />
                    <div>
                      <p className="text-sm font-medium">{license.name}</p>
                      <p className="text-xs text-muted-foreground">{license.number}</p>
                    </div>
                    <Badge variant="secondary" className="ml-auto rounded-full bg-emerald-50 text-emerald-700">
                      Verified
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact {contractor.name.split(" ")[0]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4" /> {contractor.phone}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4" /> {contractor.email}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4" /> {contractor.hours}
              </p>
              <Button className="mt-2 w-full" asChild>
                <Link href="/messages">
                  <MessageSquare className="size-4" />
                  Message
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Business Information</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                {[
                  ["Founded", String(contractor.founded)],
                  ["Team Size", contractor.teamSize],
                  ["Projects Completed", contractor.projectsCompleted],
                  ["Service Area", contractor.serviceArea],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Website</dt>
                  <dd className="flex items-center gap-1 font-medium text-primary">
                    <Globe className="size-3.5" />
                    {contractor.website}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Licenses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {contractor.licenses.map((license) => (
                <div key={license.name} className="flex items-start gap-2">
                  <Building2 className="mt-0.5 size-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{license.name}</p>
                    <p className="text-xs text-muted-foreground">{license.number}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
