import { FileSearch, HardHat, MapPin, UsersRound } from "lucide-react";

const stats = [
  { icon: UsersRound, value: "5,000+", label: "Contractors" },
  { icon: FileSearch, value: "10,000+", label: "Projects Posted" },
  { icon: HardHat, value: "50+", label: "Trades" },
  { icon: MapPin, value: "Nationwide", label: "Coverage" },
];

export function Stats() {
  return (
    <section className="bg-white pb-20 pt-0 sm:pb-24 sm:pt-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
       <div className="reveal-on-scroll grid overflow-hidden rounded-lg border border-slate-200/80 bg-gray-100 max-sm:divide-y max-sm:divide-slate-200/80 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/80 px-6 py-5 lg:px-8 lg:py-6">
  {stats.map((stat) => (
    <div
      key={stat.label}
      className="group flex items-center gap-4 px-4 py-4 sm:px-6 sm:py-0 lg:px-8"
    >
              <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-primary/6 text-primary ring-1 ring-primary/8 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <stat.icon className="size-6 stroke-[1.9]" />
              </span>
              <div className="min-w-0">
                <p className="text-[1.8rem] font-black leading-none tracking-[-0.04em] text-slate-950">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium leading-5 text-slate-600">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
