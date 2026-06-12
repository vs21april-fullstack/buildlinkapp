import Image from "next/image";
import Link from "next/link";
import { Search, Users } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16 text-white sm:py-20">
      <Image
        src="/images/cta-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Blue brand overlay keeping the site photo subtle */}
      <div aria-hidden="true" className="absolute inset-0 bg-primary/85" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-blue-700/40 via-transparent to-blue-800/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blue-900/25 to-transparent"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <h2 className="reveal-on-scroll text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready To Build
            <br />
            Better Together?
          </h2>
          <p className="mt-4 max-w-md text-white/85">
            Join contractors and subcontractors using CrewUp to grow their
            businesses and complete more projects.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            variant="secondary"
            className="h-12 rounded-xl bg-white px-8 text-base font-semibold text-primary hover:bg-white/90"
            asChild
          >
            <Link href="#find-work">
              <Search className="size-4.5" />
              Find Work
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-xl border-white/70 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="#find-contractors">
              <Users className="size-4.5" />
              Find Contractors
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
