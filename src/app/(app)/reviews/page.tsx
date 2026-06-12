import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  CircleDollarSign,
  Clock,
  Home,
  MapPin,
  MessageSquare,
  PenSquare,
  Star,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getReviews } from "@/lib/data";
import { myProfile } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

import { ReviewsExplorer } from "./reviews-explorer";

export const metadata = { title: "Reviews" };

const topicMeta: Record<string, { icon: LucideIcon; tint: string }> = {
  Quality: { icon: Award, tint: "bg-emerald-50 text-emerald-600" },
  Communication: { icon: MessageSquare, tint: "bg-blue-50 text-blue-600" },
  Timeliness: { icon: Clock, tint: "bg-violet-50 text-violet-600" },
  Value: { icon: CircleDollarSign, tint: "bg-amber-50 text-amber-600" },
};

const mostMentioned = [
  { topic: "Quality", count: 18 },
  { topic: "Communication", count: 18 },
  { topic: "Timeliness", count: 16 },
  { topic: "Value", count: 12 },
];

function ProBuildLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center rounded-2xl border bg-white p-3 shadow-xs",
        className,
      )}
    >
      <Home className="size-5 text-navy" strokeWidth={2.4} />
      <p className="mt-1 text-center text-base font-black leading-[0.95] tracking-tight text-navy">
        PRO
        <span className="block">BUILD</span>
      </p>
      <span className="mt-1 border-t border-navy/30 pt-0.5 text-[6px] font-bold uppercase tracking-[0.3em] text-navy">
        Solutions
      </span>
    </div>
  );
}

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const total = reviews.length;
  const positive = reviews.filter((r) => r.rating >= 4).length;
  const neutral = reviews.filter((r) => r.rating >= 3 && r.rating < 4).length;
  const negative = reviews.filter((r) => r.rating < 3).length;
  const average =
    total > 0
      ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / total) * 10) / 10
      : 0;

  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => Math.round(r.rating) === stars).length,
  }));

  const statBlocks: { value: string; label: string; sub?: string; tone?: string }[] = [
    { value: String(total), label: "Total Reviews" },
    { value: String(positive), label: "Positive", sub: "(4–5 stars)", tone: "text-emerald-600" },
    { value: String(neutral), label: "Neutral", sub: "(3 stars)", tone: "text-amber-600" },
    { value: String(negative), label: "Negative", sub: "(1–2 stars)", tone: "text-red-600" },
    { value: "95%", label: "Recommendation" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          See what clients are saying about your work.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-4">
          {/* Header card */}
          <Card>
            <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <ProBuildLogo className="size-24" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold">{myProfile.company}</h2>
                  {myProfile.verified && (
                    <BadgeCheck className="size-5 shrink-0 fill-primary text-white" />
                  )}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {myProfile.trades.join(", ")}
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" />
                  {myProfile.location}
                  <span className="px-0.5">·</span>
                  {myProfile.phone}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-center gap-1">
                <span className="text-4xl font-extrabold tracking-tight">
                  {average.toFixed(1)}
                </span>
                <StarRating rating={average} />
                <span className="text-xs text-muted-foreground">
                  ({total} reviews)
                </span>
                <Button className="mt-2">
                  <PenSquare className="size-4" />
                  Write a Review
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stat strip */}
          <Card>
            <CardContent className="grid grid-cols-2 gap-y-5 p-5 text-center sm:grid-cols-5 sm:divide-x sm:divide-border">
              {statBlocks.map((stat) => (
                <div key={stat.label} className="px-2">
                  <p
                    className={cn(
                      "text-xl font-extrabold tracking-tight",
                      stat.tone,
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  {stat.sub && (
                    <p className={cn("mt-0.5 text-[11px]", stat.tone)}>
                      {stat.sub}
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Filters + review list + pagination */}
          <ReviewsExplorer reviews={reviews} />
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Rating breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Rating Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2.5">
                  <span className="flex w-8 shrink-0 items-center gap-1 text-sm font-medium">
                    {row.stars}
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{
                        width: total > 0 ? `${(row.count / total) * 100}%` : "0%",
                      }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right text-sm text-muted-foreground">
                    {row.count}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Overall rating */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Overall Rating</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-4xl font-extrabold tracking-tight">
                {average.toFixed(1)}
              </p>
              <StarRating rating={average} className="mt-1.5 justify-center" />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Based on {total} reviews
              </p>
              <Button
                variant="outline"
                className="mt-4 w-full border-primary/40 text-primary hover:bg-accent hover:text-primary"
              >
                <PenSquare className="size-4" />
                Write a Review
              </Button>
            </CardContent>
          </Card>

          {/* Most mentioned */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Most Mentioned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3.5">
                {mostMentioned.map((topic) => {
                  const meta = topicMeta[topic.topic];
                  const TopicIcon = meta?.icon ?? Award;
                  return (
                    <div key={topic.topic} className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full",
                          meta?.tint ?? "bg-muted text-muted-foreground",
                        )}
                      >
                        <TopicIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">{topic.topic}</p>
                        <p className="text-xs text-muted-foreground">
                          {topic.count} reviews
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                className="mt-4 w-full border-t pt-3.5 text-left text-sm font-medium text-primary hover:underline"
              >
                View All Topics
              </button>
            </CardContent>
          </Card>

          {/* Share promo */}
          <Card className="border-primary/20 bg-gradient-to-br from-blue-50 to-accent/50">
            <CardContent className="p-5">
              <p className="font-semibold">Share Your Review</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Help others make informed decisions about their next contractor.
              </p>
              <Button
                variant="outline"
                className="mt-4 w-full border-primary/40 bg-background text-primary hover:bg-accent hover:text-primary"
              >
                <PenSquare className="size-4" />
                Write a Review
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
