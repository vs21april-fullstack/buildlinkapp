import {
  Handshake,
  ShieldCheck,
  ClipboardList,
  TrendingUp,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Find Trusted Pros",
    description:
      "Connect with verified subcontractors you can count on — licensed, insured, and reviewed.",
  },
  {
    icon: ClipboardList,
    title: "Post & Find Work",
    description:
      "Post projects in minutes or find opportunities that match your trade and skills.",
  },
  {
    icon: Handshake,
    title: "Build Relationships",
    description:
      "Network, communicate, and build long-term partnerships with reliable crews.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Win more jobs and scale your business with CrewUp's marketplace tools.",
  },
];

export function Features() {
  return (
    <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="reveal-on-scroll border-border/60 shadow-lg shadow-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
          >
            <CardContent className="flex flex-col gap-3 p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                <feature.icon className="size-5" />
              </span>
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
