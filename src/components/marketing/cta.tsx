import Link from "next/link";
import { Search, Users } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-8 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at top left, rgba(255,255,255,0.18), transparent 35%), linear-gradient(135deg, var(--primary) 0%, var(--navy-deep) 100%)",
          opacity: 0.95,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: "url('/images/cta-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <h2 className="reveal-on-scroll text-balance text-3xl font-black tracking-tight sm:text-4xl">
            Ready To Build
            <br />
            Better Together?
          </h2>
          <p className="mt-4 max-w-md text-white/84">
            Join contractors and subcontractors using BuildLink to grow their
            businesses and complete more projects.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            variant="secondary"
            className="h-11 rounded-xl bg-white px-7 text-base font-semibold text-primary hover:bg-white/90"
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
            className="h-11 rounded-xl border-white/70 bg-transparent px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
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
