import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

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
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
            For subcontractors
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find Your Next Opportunity
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-white/70">
            Browse construction projects from verified general contractors
            actively hiring skilled trades.
          </p>

          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {perks.map((perk) => (
              <li key={perk} className="reveal-on-scroll flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-brand-orange" />
                <span className="text-sm font-medium text-white/90">{perk}</span>
              </li>
            ))}
          </ul>

          <Button
            size="lg"
            className="mt-10 h-12 rounded-full px-8 text-base font-semibold"
            asChild
          >
            <Link href="/dashboard">Browse Jobs</Link>
          </Button>
        </div>

        <div className="reveal-on-scroll relative">
          <div className="absolute -inset-3 rounded-3xl bg-primary/20 blur-2xl" />
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop"
            alt="Subcontractor reviewing plans on a job site"
            width={640}
            height={480}
            className="relative aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
