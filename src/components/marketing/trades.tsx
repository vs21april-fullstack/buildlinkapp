import Image from "next/image";
import Link from "next/link";
import {
  Droplets,
  Fan,
  Hammer,
  Layers,
  Mountain,
  Paintbrush,
  Shovel,
  TreePine,
  Warehouse,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const trades = [
  { icon: Zap, label: "Electrical" },
  { icon: Droplets, label: "Plumbing" },
  { icon: Hammer, label: "Framing" },
  { icon: Mountain, label: "Concrete" },
  { icon: Warehouse, label: "Roofing" },
  { icon: Paintbrush, label: "Painting" },
  { icon: Layers, label: "Flooring" },
  { icon: Fan, label: "HVAC" },
  { icon: Shovel, label: "Excavation" },
  { icon: TreePine, label: "Landscaping" },
];

export function Trades() {
  return (
    <section id="find-contractors" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="order-2 lg:order-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            For contractors
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find Qualified Subcontractors Fast
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
            Search by trade and connect with vetted subcontractors — licensed,
            insured, and ready for your next project.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {trades.map((trade) => (
              <div
                key={trade.label}
                className="reveal-on-scroll group flex items-center gap-3 rounded-xl border bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <trade.icon className="size-4" />
                </span>
                <span className="text-sm font-medium">{trade.label}</span>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            className="mt-10 h-12 rounded-full px-8 text-base font-semibold"
            asChild
          >
            <Link href="/signup">Find Subcontractors</Link>
          </Button>
        </div>

        <div className="reveal-on-scroll relative order-1 lg:order-2">
          <div className="absolute -inset-3 rounded-3xl bg-brand-orange/15 blur-2xl" />
          <Image
            src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Contractors in hard hats reviewing plans on a job site"
            width={640}
            height={480}
            className="relative aspect-[4/3] w-full rounded-2xl border object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
