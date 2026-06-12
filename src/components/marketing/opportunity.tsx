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
    <section id="find-work" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="reveal-on-scroll">
          <Image
            src="/images/find-work.jpg"
            alt="Subcontractor in a hard hat reviewing blueprints on a construction site"
            width={762}
            height={556}
            className="w-full rounded-2xl object-cover shadow-2xl"
          />
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-primary brightness-150 saturate-150">
            Find Work
          </p>
          <h2 className="reveal-on-scroll mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find Your Next Opportunity
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/70">
            Browse construction projects from contractors actively hiring
            skilled trades.
          </p>

          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {perks.map((perk) => (
              <li key={perk} className="reveal-on-scroll flex items-center gap-3">
                <CircleCheck className="size-5 shrink-0 text-primary brightness-150 saturate-150" />
                <span className="text-sm font-medium text-white/90">{perk}</span>
              </li>
            ))}
          </ul>

          <Button
            size="lg"
            className="mt-10 h-12 rounded-xl px-8 text-base font-semibold"
            asChild
          >
            <Link href="/signup">Browse Jobs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
