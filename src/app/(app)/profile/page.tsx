import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  Globe,
  MapPin,
  Pencil,
  Phone,
  Plus,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  contractors,
  myProfile,
  reviews,
  reviewStats,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata = { title: "My Profile" };

export default function ProfilePage() {
  const portfolio = contractors[0].portfolio.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your business profile and account settings.
        </p>
      </div>

      {/* Header card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <Avatar className="size-20 rounded-2xl">
              <AvatarFallback className="rounded-2xl bg-navy text-xl font-bold text-white">
                PB
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold">{myProfile.company}</h2>
                {myProfile.verified && (
                  <BadgeCheck className="size-5 text-primary" />
                )}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {myProfile.trades.join(", ")}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" /> {myProfile.location}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="size-3.5" /> {myProfile.phone}
                </span>
                <span className="flex items-center gap-1 text-primary">
                  <Globe className="size-3.5" /> {myProfile.website}
                </span>
              </div>
            </div>
            <div className="shrink-0 space-y-3 lg:w-64">
              <Button className="w-full">
                <Pencil className="size-4" />
                Edit Profile
              </Button>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    Profile Completeness
                  </span>
                  <span className="font-semibold">{myProfile.completeness}%</span>
                </div>
                <Progress value={myProfile.completeness} className="mt-1.5" />
                <p className="mt-1 text-xs text-muted-foreground">
                  Almost complete — add more portfolio photos
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">About My Business</CardTitle>
              <Button variant="ghost" size="sm">
                <Pencil className="size-3.5" />
                Edit
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {myProfile.about}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Services</CardTitle>
              <Button variant="ghost" size="sm">
                <Plus className="size-3.5" />
                Add Service
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {myProfile.services.map((service) => (
                  <li key={service} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="size-4 text-primary" />
                    {service}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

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
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold">
                  {reviewStats.average}
                </span>
                <StarRating rating={reviewStats.average} />
                <span className="text-sm text-muted-foreground">
                  ({reviewStats.total} reviews)
                </span>
              </div>
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="rounded-xl border p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className={cn("text-xs font-bold", review.tint)}>
                        {review.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{review.author}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <StarRating rating={review.rating} size="size-3.5" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {review.text}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Recent Projects</CardTitle>
              <Button variant="ghost" size="sm">
                <Plus className="size-3.5" />
                Add Project
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                {portfolio.map((item) => (
                  <div key={item.title} className="overflow-hidden rounded-xl border">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={180}
                      className="aspect-[5/3] w-full object-cover"
                    />
                    <div className="p-3">
                      <p className="truncate text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.trade} · {item.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Profile Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                {myProfile.statistics.map((stat) => (
                  <div key={stat.label} className="flex justify-between">
                    <dt className="text-muted-foreground">{stat.label}</dt>
                    <dd className="font-semibold">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
                Member since {myProfile.memberSince}
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-accent/40">
            <CardContent className="p-5">
              <p className="font-semibold">Grow Your Business</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Complete your profile and add more portfolio photos to attract
                more clients.
              </p>
              <Button size="sm" className="mt-4 rounded-full">
                <Camera className="size-4" />
                Add Photos
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
