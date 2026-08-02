import Image from "next/image";
import Link from "next/link";
import { CirclePlus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute top-[-7px] inset-y-0 right-0 w-full lg:w-[58%]">
        <Image
          src="/images/hero-crew.jpg"
          alt="Two contractors in hi-vis vests and hard hats reviewing a project on a tablet at a construction site"
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/60 lg:via-white/18 lg:via-35% lg:to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-28 sm:px-6 sm:pt-20 sm:pb-32 lg:px-8 lg:pt-18 lg:pb-36">
        <div className="max-w-[33rem]">
          <h1 className="animate-rise text-balance text-5xl font-bold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-[5.2rem] lg:leading-[0.96]">
            Build Better.
            <br />
            <span className="text-primary">Together.</span>
          </h1>
          <p className="animate-rise-delay-1 mt-6 max-w-[29rem] text-[1.05rem] leading-10 text-slate-600 sm:text-xl/10">
            BuildLink is the marketplace for general contractors to find trusted
            subcontractors and build stronger teams.
          </p>
          <div className="animate-rise-delay-2 mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-md px-7 text-base font-semibold"
              asChild
            >
              <Link href="#find-contractors">
                <Search className="size-4.5" />
                Find Subcontractors
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-md border-primary/50 bg-white px-7 text-base font-semibold text-primary shadow-sm hover:bg-primary/5 hover:text-primary"
              asChild
            >
              <Link href="/signup">
                <CirclePlus className="size-4.5" />
                Post a Project
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
