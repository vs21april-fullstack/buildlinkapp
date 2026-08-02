import Image from "next/image";
import Link from "next/link";
import { CircleCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

const perks = [
  "Search by trade",
  "Company profiles",
  "Search by location",
  "Project alerts",
  "Direct contractor messaging",
  "Mobile friendly",
];

export function Opportunity() {
  return (
    <section id="find-work" className="bg-navy py-12 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8">
        <div className="reveal-on-scroll">
          <Image
            src="/images/find-work.jpg"
            alt="Subcontractor in a hard hat reviewing blueprints on a construction site"
            width={762}
            height={556}
            className="aspect-[1.08/1] w-full rounded-lg object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary brightness-150 saturate-150">
            Find Work
          </p>
          <h2 className="reveal-on-scroll mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Find Your Next Opportunity
          </h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/74 sm:text-base">
            Browse construction projects from contractors actively hiring
            skilled trades.
          </p>

          <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {perks.map((perk) => (
             <li
  key={perk}
  className="reveal-on-scroll flex items-center gap-3"
>
  <span className="flex size-5 shrink-0 items-center justify-center rounded-full brightness-150 saturate-150 bg-emerald-800">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="size-3 text-white"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  </span>
  <span className="text-sm font-medium text-white/90">
    {perk}
  </span>
</li>
            ))}
          </ul>

          <Button
            size="lg"
            className="mt-9 h-11 rounded-md px-7 text-base font-semibold shadow-md shadow-primary/20"
            asChild
          >
            <Link href="/signup">Browse Jobs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
