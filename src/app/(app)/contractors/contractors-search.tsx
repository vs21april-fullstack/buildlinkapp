"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Star,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { allTrades } from "@/lib/config";
import type { Contractor } from "@/lib/types";
import { cn } from "@/lib/utils";

/* Display-only constants to mirror the mock catalog size */
const TOTAL_RESULTS = 95;
const PAGE_COUNT = 5;

const serviceAreas = [
  "Within 25 miles",
  "Within 50 miles",
  "Within 100 miles",
  "Statewide",
] as const;

const experienceOptions = [
  { value: "1", label: "1+ years" },
  { value: "5", label: "5+ years" },
  { value: "10", label: "10+ years" },
  { value: "15", label: "15+ years" },
] as const;

const ratingOptions = ["4.5", "4.0", "3.5"] as const;

export function ContractorsSearch({ contractors }: { contractors: Contractor[] }) {
  const locations = Array.from(new Set(contractors.map((c) => c.location)));
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<string>("all");
  const [city, setCity] = useState<string>("all");
  const [filterLocation, setFilterLocation] = useState("");
  const [serviceArea, setServiceArea] = useState<string>(serviceAreas[1]);
  const [licensedOnly, setLicensedOnly] = useState(false);
  const [insuredOnly, setInsuredOnly] = useState(false);
  const [bondedOnly, setBondedOnly] = useState(false);
  const [ratingChecks, setRatingChecks] = useState<string[]>([]);
  const [experience, setExperience] = useState<string>("");
  const [availableNow, setAvailableNow] = useState(false);
  const [availableUpcoming, setAvailableUpcoming] = useState(false);
  const [page, setPage] = useState(1);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = filterLocation.trim().toLowerCase();
    const minRating =
      ratingChecks.length > 0
        ? Math.min(...ratingChecks.map(Number))
        : undefined;
    return contractors.filter((c) => {
      if (
        q &&
        ![c.name, ...c.trades, ...c.services]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (trade !== "all" && !c.trades.includes(trade)) return false;
      if (city !== "all" && c.location !== city) return false;
      if (loc && !c.location.toLowerCase().includes(loc)) return false;
      if (licensedOnly && !c.licensed) return false;
      if (insuredOnly && !c.insured) return false;
      if (bondedOnly && !c.bonded) return false;
      if (minRating !== undefined && c.rating < minRating) return false;
      if (experience && c.yearsInBusiness < Number(experience)) return false;
      if (availableNow && !availableUpcoming && !c.availableNow) return false;
      if (availableUpcoming && !availableNow && c.availableNow) return false;
      return true;
    });
  }, [
    query,
    trade,
    city,
    filterLocation,
    licensedOnly,
    insuredOnly,
    bondedOnly,
    ratingChecks,
    experience,
    availableNow,
    availableUpcoming,
  ]);

  const clearAll = () => {
    setQuery("");
    setTrade("all");
    setCity("all");
    setFilterLocation("");
    setServiceArea(serviceAreas[1]);
    setLicensedOnly(false);
    setInsuredOnly(false);
    setBondedOnly(false);
    setRatingChecks([]);
    setExperience("");
    setAvailableNow(false);
    setAvailableUpcoming(false);
    setPage(1);
  };

  const toggleRating = (value: string, checked: boolean) =>
    setRatingChecks((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value),
    );

  return (
    <div className="space-y-6">
      {/* Search bar */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by trade, keyword, or company"
              className="pl-9"
            />
          </div>
          <Select value={trade} onValueChange={setTrade}>
            <SelectTrigger className="lg:w-44">
              <SelectValue placeholder="All Trades" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Trades</SelectItem>
              {allTrades.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="lg:w-44">
              <MapPin className="size-4 text-muted-foreground" />
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Location</SelectItem>
              {locations.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="lg:px-8">
            <Search className="size-4" />
            Search
          </Button>
        </CardContent>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        {/* Results */}
        <div className="space-y-4">
          {results.map((contractor) => (
            <Card
              key={contractor.id}
              className="transition-shadow hover:shadow-md"
            >
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row">
                <Avatar className="size-14 shrink-0 rounded-xl">
                  <AvatarFallback
                    className={cn(
                      "rounded-xl text-sm font-bold",
                      contractor.tint,
                    )}
                  >
                    {contractor.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/contractors/${contractor.id}`}
                          className="truncate font-semibold hover:text-primary hover:underline"
                        >
                          {contractor.name}
                        </Link>
                        {contractor.verified && (
                          <BadgeCheck className="size-4 shrink-0 fill-primary text-white" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {contractor.trades.join(", ")}
                      </p>
                    </div>
                    <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-primary">
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                      {contractor.rating}
                      <span className="font-normal">
                        ({contractor.reviewCount})
                      </span>
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    {contractor.location} · {contractor.yearsInBusiness} yrs in
                    business
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {contractor.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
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
                </div>

                <div className="flex shrink-0 flex-row gap-2 sm:w-32 sm:flex-col sm:justify-center">
                  <Button className="flex-1 sm:w-full sm:flex-none" asChild>
                    <Link href={`/contractors/${contractor.id}`}>
                      View Profile
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 sm:w-full sm:flex-none"
                    asChild
                  >
                    <Link href="/messages">Message</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {results.length === 0 && (
            <Card>
              <CardContent className="py-16 text-center">
                <p className="font-medium">No contractors match your filters</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try removing a filter or broadening your search.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Pagination */}
          {results.length > 0 && (
            <div className="flex flex-col items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="size-4" />
                </Button>
                {Array.from({ length: PAGE_COUNT }, (_, i) => i + 1).map(
                  (n) => (
                    <Button
                      key={n}
                      variant={n === page ? "default" : "outline"}
                      size="icon"
                      className="size-9"
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </Button>
                  ),
                )}
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  disabled={page === PAGE_COUNT}
                  onClick={() => setPage((p) => Math.min(PAGE_COUNT, p + 1))}
                  aria-label="Next page"
                >
                  <ChevronRight className="size-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Showing 1 to {results.length} of {TOTAL_RESULTS} results
              </p>
            </div>
          )}
        </div>

        {/* Filter sidebar */}
        <Card className="lg:sticky lg:top-24">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Filter Results</CardTitle>
            <button
              type="button"
              onClick={clearAll}
              className="text-sm font-medium text-primary hover:underline"
            >
              Clear all
            </button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Trade</Label>
              <Select value={trade} onValueChange={setTrade}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a Trade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Trades</SelectItem>
                  {allTrades.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter-location">Location</Label>
              <Input
                id="filter-location"
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                placeholder="City, State or ZIP"
              />
            </div>

            <div className="space-y-2">
              <Label>Service Area</Label>
              <Select value={serviceArea} onValueChange={setServiceArea}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {serviceAreas.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>License &amp; Insurance</Label>
              <div className="grid grid-cols-2 gap-x-2 gap-y-3">
                {(
                  [
                    ["Licensed", licensedOnly, setLicensedOnly],
                    ["Insured", insuredOnly, setInsuredOnly],
                    ["Bonded", bondedOnly, setBondedOnly],
                  ] as const
                ).map(([label, value, setter]) => (
                  <div key={label} className="flex items-center gap-2">
                    <Checkbox
                      id={`filter-${label}`}
                      checked={value}
                      onCheckedChange={(checked) => setter(checked === true)}
                    />
                    <Label
                      htmlFor={`filter-${label}`}
                      className="font-normal"
                    >
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Rating</Label>
              {ratingOptions.map((value) => (
                <div key={value} className="flex items-center gap-2">
                  <Checkbox
                    id={`filter-rating-${value}`}
                    checked={ratingChecks.includes(value)}
                    onCheckedChange={(checked) =>
                      toggleRating(value, checked === true)
                    }
                  />
                  <Label
                    htmlFor={`filter-rating-${value}`}
                    className="flex items-center gap-1 font-normal"
                  >
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    <span>{value} &amp; up</span>
                  </Label>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label>Years in Business</Label>
              <Select value={experience} onValueChange={setExperience}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Experience" />
                </SelectTrigger>
                <SelectContent>
                  {experienceOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Availability</Label>
              {(
                [
                  ["Available Now", availableNow, setAvailableNow],
                  [
                    "Available for Upcoming Projects",
                    availableUpcoming,
                    setAvailableUpcoming,
                  ],
                ] as const
              ).map(([label, value, setter]) => (
                <div key={label} className="flex items-center gap-2">
                  <Checkbox
                    id={`filter-${label}`}
                    checked={value}
                    onCheckedChange={(checked) => setter(checked === true)}
                  />
                  <Label htmlFor={`filter-${label}`} className="font-normal">
                    {label}
                  </Label>
                </div>
              ))}
            </div>

            <Button className="w-full">Apply Filters</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
