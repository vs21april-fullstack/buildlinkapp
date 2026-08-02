import {  Star, StarHalf, Users } from "lucide-react";
import { FaHandshake } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { FaHelmetSafety } from "react-icons/fa6";


const stats = [
  { icon: FaUsers, value: "5,000+", label: "Active Members" },
  { icon: FaHandshake, value: "10,000+", label: "Connections Made" },
  { icon: FaHelmetSafety, value: "50+", label: "Contracting Trades" },
];

function Stars() {
  return (
    <span className="flex items-center gap-1" aria-label="Rated 4.9 out of 5">
      {Array.from({ length: 4 }, (_, i) => (
        <Star key={i} className="size-6 fill-amber-400 text-amber-400" />
      ))}
      <span className="relative">
        <Star className="size-6 text-amber-400" />
        <StarHalf className="absolute inset-0 size-6 fill-amber-400 text-amber-400" />
      </span>
    </span>
  );
}

export function Trust() {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-wider text-primary">
          Trusted by Industry Professionals
        </p>

        <div className="mt-8 grid gap-y-10 max-sm:grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-slate-200/80 lg:grid-cols-4">
          <div className="reveal-on-scroll flex flex-col items-center gap-2.5 px-4 text-center">
            <Stars />
            <p className="text-[1.8rem] font-black leading-none tracking-[-0.04em] text-slate-950">
              4.9/5
            </p>
            <p className="mt-1 text-sm font-medium leading-5 text-slate-600">
              Average Rating
            </p>
          </div>

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="reveal-on-scroll flex flex-col items-center gap-2.5 px-4 text-center"
            >
              <span className="flex h-9 items-center">
                <stat.icon className="size-13 text-primary" />
              </span>
              <p className="text-2xl font-extrabold tracking-tight">
                {stat.value}
              </p>
              <p className="-mt-1.5 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
