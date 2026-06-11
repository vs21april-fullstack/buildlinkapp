import { HardHat, ClipboardList, Wrench, MapPin } from "lucide-react";

const stats = [
  { icon: HardHat, value: "5,000+", label: "Contractors" },
  { icon: ClipboardList, value: "10,000+", label: "Projects Posted" },
  { icon: Wrench, value: "50+", label: "Trades Covered" },
  { icon: MapPin, value: "Nationwide", label: "Coverage" },
];

export function Stats() {
  return (
    <section className="border-y bg-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="reveal-on-scroll flex flex-col items-center gap-1 text-center"
          >
            <stat.icon className="mb-2 size-6 text-primary" />
            <p className="text-3xl font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
