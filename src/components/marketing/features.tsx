import {
  ChartNoAxesCombined,
  FileSearch,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Find Trusted Pros",
    description: "Connect with verified subcontractors you can count on.",
  },
  {
    icon: FileSearch,
    title: "Post & Find Work",
    description: "Post projects or find opportunities that match your skills.",
  },
  {
    icon: Users,
    title: "Build Relationships",
    description: "Network, communicate, and build long-term partnerships.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Grow Your Business",
    description: "Win more jobs and scale your business with CrewUp.",
  },
];

export function Features() {
  return (
    <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <div className="reveal-on-scroll grid rounded-2xl border border-border/60 bg-white shadow-xl shadow-navy/10 max-sm:divide-y max-sm:divide-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70 p-6 lg:p-7">
        {features.map((feature) => (
          <div key={feature.title} className="flex gap-3.5 p-6 lg:p-7">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
              <feature.icon className="size-5.5" />
            </span>
            <div>
              <h3 className="flex min-h-12 items-center text-base font-semibold">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
