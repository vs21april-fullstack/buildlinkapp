import { FileSearch, HardHat, MapPin, UsersRound } from "lucide-react";

const stats = [
  { icon: UsersRound, value: "5,000+", label: "Contractors" },
  { icon: FileSearch, value: "10,000+", label: "Projects Posted" },
  { icon: HardHat, value: "50+", label: "Trades" },
  { icon: MapPin, value: "Nationwide", label: "Coverage" },
];

export function Stats() {
  return (
    <section className="bg-white pb-20 pt-14 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-on-scroll grid rounded-2xl border border-border/60 bg-white shadow-lg shadow-navy/5 max-sm:divide-y max-sm:divide-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex items-center gap-4 p-6 lg:p-7"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-primary ring-1 ring-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <stat.icon className="size-6" />
              </span>
              <div>
                <p className="text-2xl font-extrabold tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
