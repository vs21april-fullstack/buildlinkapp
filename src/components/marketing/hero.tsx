import Image from "next/image";
import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=2000&auto=format&fit=crop"
        alt="Construction crew working on a building site"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/80 to-navy/40" />

      <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8 lg:py-44">
        <div className="max-w-2xl">
          <h1 className="animate-rise text-balance text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Build Better.
            <br />
            <span className="text-primary brightness-150 saturate-150">
              Together.
            </span>
          </h1>
          <p className="animate-rise-delay-1 mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            CrewUp is the marketplace for general contractors to find trusted
            subcontractors and build stronger teams.
          </p>
          <div className="animate-rise-delay-2 mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="h-12 rounded-full bg-white px-7 text-base font-semibold text-navy hover:bg-white/90"
              asChild
            >
              <Link href="#find-contractors">
                <Search className="size-4" />
                Find Subcontractors
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/40 bg-transparent px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/dashboard">
                <Plus className="size-4" />
                Post a Project
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
