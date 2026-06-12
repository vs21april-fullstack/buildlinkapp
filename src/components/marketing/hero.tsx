import Image from "next/image";
import Link from "next/link";
import { CirclePlus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
        <Image
          src="/images/hero-crew.jpg"
          alt="Two contractors in hi-vis vests and hard hats reviewing a project on a tablet at a construction site"
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/55 lg:via-white/20 lg:via-30% lg:to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-36 sm:px-6 sm:pt-24 sm:pb-40 lg:px-8 lg:pt-28 lg:pb-44">
        <div className="max-w-2xl">
          <h1 className="animate-rise text-balance text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Build Better.
            <br />
            <span className="text-primary">Together.</span>
          </h1>
          <p className="animate-rise-delay-1 mt-6 max-w-[27rem] text-lg leading-relaxed text-muted-foreground">
            CrewUp is the marketplace for general contractors to find trusted
            subcontractors and build stronger teams.
          </p>
          <div className="animate-rise-delay-2 mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-13 rounded-xl px-7 text-base font-semibold"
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
              className="h-13 rounded-xl border-primary/60 bg-white px-7 text-base font-semibold text-primary hover:bg-primary/5 hover:text-primary"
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
