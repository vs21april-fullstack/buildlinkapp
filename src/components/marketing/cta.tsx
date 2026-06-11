import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-center text-white sm:py-28">
      {/* Subtle blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="reveal-on-scroll text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
          Ready To Build Together?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Join thousands of contractors and subcontractors growing their
          business with CrewUp.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            variant="secondary"
            className="h-12 rounded-full bg-white px-8 text-base font-semibold text-navy hover:bg-white/90"
            asChild
          >
            <Link href="#find-work">
              <Search className="size-4" />
              Find Work
            </Link>
          </Button>
          <Button
            size="lg"
            className="h-12 rounded-full px-8 text-base font-semibold"
            asChild
          >
            <Link href="/dashboard">
              <Plus className="size-4" />
              Post a Project
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
