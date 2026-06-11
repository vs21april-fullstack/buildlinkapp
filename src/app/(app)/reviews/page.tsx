import { BadgeCheck, Camera, PenSquare, Share2 } from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { myProfile, reviews, reviewStats, type Review } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Reviews" };

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarFallback className={cn("text-xs font-bold", review.tint)}>
              {review.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-semibold">{review.author}</p>
            <p className="text-xs text-muted-foreground">{review.date}</p>
          </div>
          <span className="flex items-center gap-1.5">
            <StarRating rating={review.rating} size="size-3.5" />
            <span className="text-sm font-semibold">{review.rating.toFixed(1)}</span>
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {review.text}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-muted/40 p-3 sm:grid-cols-4">
          {(
            [
              ["Quality", review.ratings.quality],
              ["Timeliness", review.ratings.timeliness],
              ["Communication", review.ratings.communication],
              ["Value", review.ratings.value],
            ] as const
          ).map(([label, value]) => (
            <div key={label}>
              <p className="text-xs text-muted-foreground">{label}</p>
              <StarRating rating={value} size="size-3" className="mt-0.5" />
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="rounded-full font-normal">
            Project: {review.project}
          </Badge>
          {review.hasPhotos && (
            <Badge variant="secondary" className="rounded-full bg-blue-50 text-blue-700">
              <Camera className="size-3" /> With photos
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ReviewsPage() {
  const withPhotos = reviews.filter((r) => r.hasPhotos);
  const positive = reviews.filter((r) => r.rating >= 4);
  const neutral = reviews.filter((r) => r.rating >= 3 && r.rating < 4);
  const negative = reviews.filter((r) => r.rating < 3);
  const maxCount = Math.max(...reviewStats.breakdown.map((b) => b.count));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          See what clients are saying about your work.
        </p>
      </div>

      {/* Header */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="size-16 rounded-2xl">
            <AvatarFallback className="rounded-2xl bg-navy text-lg font-bold text-white">
              PB
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold">{myProfile.company}</h2>
              <BadgeCheck className="size-4 text-primary" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-3xl font-extrabold">{reviewStats.average}</span>
              <div>
                <StarRating rating={reviewStats.average} />
                <p className="text-xs text-muted-foreground">
                  {reviewStats.total} reviews
                </p>
              </div>
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-xl font-extrabold">{reviewStats.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-emerald-600">
                {reviewStats.positive}
              </p>
              <p className="text-xs text-muted-foreground">Positive</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-orange-600">
                {reviewStats.negative}
              </p>
              <p className="text-xs text-muted-foreground">Negative</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Reviews list */}
        <Tabs defaultValue="all">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="all">All Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="photos">With Photos ({withPhotos.length})</TabsTrigger>
            <TabsTrigger value="positive">Positive ({positive.length})</TabsTrigger>
            <TabsTrigger value="neutral">Neutral ({neutral.length})</TabsTrigger>
            <TabsTrigger value="negative">Negative ({negative.length})</TabsTrigger>
          </TabsList>

          {(
            [
              ["all", reviews],
              ["photos", withPhotos],
              ["positive", positive],
              ["neutral", neutral],
              ["negative", negative],
            ] as const
          ).map(([key, list]) => (
            <TabsContent key={key} value={key} className="mt-4 space-y-4">
              {list.length > 0 ? (
                list.map((review) => <ReviewCard key={review.id} review={review} />)
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-sm text-muted-foreground">
                    No reviews in this category yet.
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Rating Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {reviewStats.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="w-7 shrink-0 text-sm font-medium">
                    {row.stars}★
                  </span>
                  <Progress
                    value={(row.count / maxCount) * 100}
                    className="h-2"
                  />
                  <span className="w-6 shrink-0 text-right text-sm text-muted-foreground">
                    {row.count}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Overall Rating</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-4xl font-extrabold">{reviewStats.average}</p>
              <StarRating rating={reviewStats.average} className="mt-1 justify-center" />
              <p className="mt-1 text-xs text-muted-foreground">
                Based on {reviewStats.total} reviews
              </p>
              <Button className="mt-4 w-full rounded-full">
                <PenSquare className="size-4" />
                Write a Review
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Most Mentioned</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {reviewStats.mostMentioned.map((topic) => (
                <Badge
                  key={topic.topic}
                  variant="secondary"
                  className="rounded-full bg-accent text-accent-foreground"
                >
                  {topic.topic} ({topic.count})
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-accent/40">
            <CardContent className="p-5">
              <p className="font-semibold">Share Your Reviews</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Showcase your ratings on your website and proposals.
              </p>
              <Button variant="outline" size="sm" className="mt-4 rounded-full">
                <Share2 className="size-4" />
                Share
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
