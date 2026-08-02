"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

/* Local display data not present in mock-data ---------------------- */

const reviewPhotos: Record<string, string[]> = {
  rv1: [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=400&auto=format&fit=crop",
  ],
  rv2: [
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&auto=format&fit=crop",
    "https://images.pexels.com/photos/2760241/pexels-photo-2760241.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&auto=format&fit=crop",
  ],
  rv4: [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&auto=format&fit=crop",
    "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.unsplash.com/photo-1448630360428-65456885c650?w=400&auto=format&fit=crop",
  ],
};

type FilterKey = "all" | "photos" | "positive" | "neutral" | "negative";
type SortKey = "recent" | "highest" | "lowest";

const filterMatchers: Record<FilterKey, (review: Review) => boolean> = {
  all: () => true,
  photos: (review) => review.hasPhotos,
  positive: (review) => review.rating >= 4,
  neutral: (review) => review.rating >= 3 && review.rating < 4,
  negative: (review) => review.rating < 3,
};

const PAGE_SIZE = 3;

/* Review card -------------------------------------------------------- */

function ReviewCard({ review }: { review: Review }) {
  const photos = review.hasPhotos ? (reviewPhotos[review.id] ?? []) : [];
  const criteria = [
    ["Quality", review.ratings.quality],
    ["Timeliness", review.ratings.timeliness],
    ["Communication", review.ratings.communication],
    ["Value", review.ratings.value],
  ] as const;

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex gap-6">
          {/* Main */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-3">
              <Avatar className="size-10 shrink-0">
                <AvatarFallback className={cn("text-xs font-bold", review.tint)}>
                  {review.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="text-sm font-semibold">{review.author}</p>
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                    <BadgeCheck className="size-3.5 fill-emerald-500 text-white" />
                    Verified Client
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <StarRating rating={review.rating} size="size-3.5" />
                  <span className="text-sm font-semibold">
                    {review.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · {review.date}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {review.text}
            </p>

            {photos.length > 0 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {photos.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Photo from ${review.author}'s review of ${review.project}`}
                    width={144}
                    height={96}
                    className="h-16 w-24 shrink-0 rounded-lg border object-cover"
                  />
                ))}
              </div>
            )}

            <span className="mt-3.5 inline-flex max-w-full items-center gap-1 rounded-lg bg-muted px-2.5 py-1 text-xs text-muted-foreground">
              Project:
              <span className="truncate font-medium text-foreground">
                {review.project}
              </span>
            </span>
          </div>

          {/* Per-criteria ratings */}
          <div className="hidden w-44 shrink-0 flex-col lg:flex">
            <Button
              variant="ghost"
              size="icon-sm"
              className="-mt-1 -mr-1 self-end text-muted-foreground"
              aria-label="Review options"
            >
              <MoreHorizontal className="size-4" />
            </Button>
            <div className="mt-1 space-y-2">
              {criteria.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <StarRating rating={value} size="size-3" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Per-criteria ratings (small screens) */}
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-muted/40 p-3 sm:grid-cols-4 lg:hidden">
          {criteria.map(([label, value]) => (
            <div key={label}>
              <p className="text-xs text-muted-foreground">{label}</p>
              <StarRating rating={value} size="size-3" className="mt-0.5" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/* Explorer ----------------------------------------------------------- */

export function ReviewsExplorer({ reviews }: { reviews: Review[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [sort, setSort] = useState<SortKey>("recent");
  const [page, setPage] = useState(1);

  const withPhotosCount = reviews.filter(filterMatchers.photos).length;
  const positiveCount = reviews.filter(filterMatchers.positive).length;
  const neutralCount = reviews.filter(filterMatchers.neutral).length;
  const negativeCount = reviews.filter(filterMatchers.negative).length;

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: "All Reviews" },
    { key: "photos", label: `With Photos (${withPhotosCount})` },
    { key: "positive", label: `Positive (${positiveCount})` },
    { key: "neutral", label: `Neutral (${neutralCount})` },
    { key: "negative", label: `Negative (${negativeCount})` },
  ];

  const filtered = reviews.filter(filterMatchers[filter]);
  const sorted =
    sort === "recent"
      ? filtered
      : [...filtered].sort((a, b) =>
          sort === "highest" ? b.rating - a.rating : a.rating - b.rating,
        );

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="space-y-4">
      {/* Filter tabs + sort */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-2 p-3">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setFilter(tab.key);
                setPage(1);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                filter === tab.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
          <div className="ml-auto">
            <Select
              value={sort}
              onValueChange={(value) => {
                setSort(value as SortKey);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-36" aria-label="Sort reviews">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="highest">Highest Rated</SelectItem>
                <SelectItem value="lowest">Lowest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Review cards */}
      {visible.length > 0 ? (
        visible.map((review) => <ReviewCard key={review.id} review={review} />)
      ) : (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No reviews in this category yet.
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {sorted.length > 0 && (
        <div className="flex items-center justify-end gap-1.5 pt-1">
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <Button
              key={n}
              variant={n === currentPage ? "default" : "outline"}
              size="icon"
              onClick={() => setPage(n)}
              aria-label={`Page ${n}`}
              aria-current={n === currentPage ? "page" : undefined}
            >
              {n}
            </Button>
          ))}
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === pageCount}
            onClick={() => setPage(currentPage + 1)}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
