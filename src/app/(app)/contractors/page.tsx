"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, MapPin, Search } from "lucide-react";

import { StarRating } from "@/components/app/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { allTrades, contractors } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const serviceAreas = ["Within 25 miles", "Within 50 miles", "Within 100 miles", "Statewide"];

export default function ContractorsPage() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<string>("all");
  const [location, setLocation] = useState("");
  const [licensedOnly, setLicensedOnly] = useState(false);
  const [insuredOnly, setInsuredOnly] = useState(false);
  const [bondedOnly, setBondedOnly] = useState(false);
  const [minRating, setMinRating] = useState<string>("any");
  const [availableOnly, setAvailableOnly] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = location.trim().toLowerCase();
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
      if (loc && !c.location.toLowerCase().includes(loc)) return false;
      if (licensedOnly && !c.licensed) return false;
      if (insuredOnly && !c.insured) return false;
      if (bondedOnly && !c.bonded) return false;
      if (minRating !== "any" && c.rating < Number(minRating)) return false;
      if (availableOnly && !c.availableNow) return false;
      return true;
    });
  }, [query, trade, location, licensedOnly, insuredOnly, bondedOnly, minRating, availableOnly]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Find Contractors</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Search and connect with trusted subcontractors.
        </p>
      </div>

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
          <div className="relative lg:w-44">
            <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="pl-9"
            />
          </div>
          <Button className="lg:px-8">
            <Search className="size-4" />
            Search
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Results */}
        <div className="space-y-4">
          {results.map((contractor) => (
            <Card key={contractor.id} className="transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row">
                <Avatar className="size-14 rounded-xl">
                  <AvatarFallback
                    className={cn("rounded-xl text-sm font-bold", contractor.tint)}
                  >
                    {contractor.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/contractors/${contractor.id}`}
                      className="font-semibold hover:text-primary hover:underline"
                    >
                      {contractor.name}
                    </Link>
                    {contractor.verified && (
                      <BadgeCheck className="size-4 text-primary" />
                    )}
                    <span className="ml-auto flex items-center gap-1.5 text-sm">
                      <StarRating rating={contractor.rating} size="size-3.5" />
                      <span className="font-semibold">{contractor.rating}</span>
                      <span className="text-muted-foreground">
                        ({contractor.reviewCount})
                      </span>
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {contractor.trades.join(", ")}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {contractor.location} · {contractor.yearsInBusiness} yrs in
                    business
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {contractor.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {contractor.licensed && (
                      <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
                        Licensed
                      </Badge>
                    )}
                    {contractor.insured && (
                      <Badge variant="secondary" className="rounded-full bg-blue-50 text-blue-700">
                        Insured
                      </Badge>
                    )}
                    {contractor.bonded && (
                      <Badge variant="secondary" className="rounded-full bg-violet-50 text-violet-700">
                        Bonded
                      </Badge>
                    )}
                    {contractor.availableNow && (
                      <Badge variant="secondary" className="rounded-full bg-orange-50 text-orange-700">
                        Available Now
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:justify-center">
                  <Button className="flex-1 sm:flex-none" asChild>
                    <Link href={`/contractors/${contractor.id}`}>View Profile</Link>
                  </Button>
                  <Button variant="outline" className="flex-1 sm:flex-none" asChild>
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

          <p className="text-sm text-muted-foreground">
            Showing 1 to {results.length} of {results.length} results
          </p>
        </div>

        {/* Filters */}
        <Card className="h-fit lg:sticky lg:top-24">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Filter Results</CardTitle>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTrade("all");
                setLocation("");
                setLicensedOnly(false);
                setInsuredOnly(false);
                setBondedOnly(false);
                setMinRating("any");
                setAvailableOnly(false);
              }}
              className="text-sm font-medium text-primary hover:underline"
            >
              Clear all
            </button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Service Area</Label>
              <Select defaultValue={serviceAreas[1]}>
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
              <Label>License & Insurance</Label>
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
                  <Label htmlFor={`filter-${label}`} className="font-normal">
                    {label}
                  </Label>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label>Minimum Rating</Label>
              <Select value={minRating} onValueChange={setMinRating}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any rating</SelectItem>
                  <SelectItem value="4.5">4.5+ stars</SelectItem>
                  <SelectItem value="4">4+ stars</SelectItem>
                  <SelectItem value="3">3+ stars</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Availability</Label>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="filter-available"
                  checked={availableOnly}
                  onCheckedChange={(checked) => setAvailableOnly(checked === true)}
                />
                <Label htmlFor="filter-available" className="font-normal">
                  Available now
                </Label>
              </div>
            </div>

            <Button className="w-full">Apply Filters</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
