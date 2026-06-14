import Image from "next/image";
import Link from "next/link";
import {
  BrickWall,
  Fan,
  Frame,
  House,
  Layers,
  PaintRoller,
  PanelsTopLeft,
  Sprout,
  Tractor,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const trades = [
  { icon: Zap, label: "Electrical" },
  { icon: Wrench, label: "Plumbing" },
  { icon: Fan, label: "HVAC" },
  { icon: House, label: "Roofing" },
  { icon: Truck, label: "Concrete" },
  { icon: Frame, label: "Framing" },
  { icon: PanelsTopLeft, label: "Drywall" },
  { icon: PaintRoller, label: "Painting" },
  { icon: Layers, label: "Flooring" },
  { icon: Tractor, label: "Excavation" },
  { icon: Sprout, label: "Landscaping" },
  { icon: BrickWall, label: "Masonry" },
];

export function Trades() {
  return (
    <section id="find-contractors" className="bg-white py-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.9fr] lg:gap-14 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Find Contractors
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-black tracking-tight sm:text-4xl">
            Find Qualified Subcontractors Fast
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
            Search trusted professionals across dozens of construction trades.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {trades.map((trade) => (
              <div
                key={trade.label}
                className="reveal-on-scroll flex flex-col items-center gap-3 rounded-xl border border-border/70 bg-white px-2 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <trade.icon className="size-7 text-primary" strokeWidth={1.5} />
                <span className="text-xs font-medium">{trade.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              className="h-11 rounded-md px-7 text-base font-semibold"
              asChild
            >
              <Link href="/signup">Find Contractors</Link>
            </Button>
          </div>
        </div>

        <div className="reveal-on-scroll">
          <Image
            src="/images/find-contractors.jpg"
            alt="Two contractors in hi-vis vests and hard hats reviewing bids on a tablet"
            width={556}
            height={612}
            className="aspect-[0.92/1] w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
