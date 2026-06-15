"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "CrewUp helped us find three electricians within 24 hours. Incredible platform for any GC.",
    name: "John Smith",
    company: "Al Arab Construction",
    trade: "Electrical",
photo: "https://i.pravatar.cc/150?img=1",
  },
  {
    quote: "We've built our entire subcontractor network through CrewUp. It's saved us weeks of sourcing.",
    name: "Maria Lopez",
    company: "Lopez Builds LLC",
    trade: "Framing",
photo: "https://i.pravatar.cc/150?img=12",
  },
  {
    quote: "As a plumbing sub, CrewUp connected me with GCs I never would have found on my own.",
    name: "Derek Johnson",
    company: "Johnson Plumbing Co.",
    trade: "Plumbing",
photo: "https://i.pravatar.cc/150?img=23",
  },
  {
    quote: "The verification process gave us confidence in every hire. No more guessing about credentials.",
    name: "Sandra Lee",
    company: "Summit Contractors",
    trade: "Roofing",
photo: "https://i.pravatar.cc/150?img=34",
  },
  {
    quote: "CrewUp's platform is intuitive and fast. We filled five positions in one week.",
    name: "Tom Baker",
    company: "Baker & Sons General",
    trade: "Concrete",
photo: "https://i.pravatar.cc/150?img=45",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const total = testimonials.length;
  const visible = 3;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);
  
const getVisible = () => {
  if (typeof window !== "undefined" && window.innerWidth < 640) {
    return [testimonials[current]];
  }
  return [0, 1, 2].map((offset) => testimonials[(current + offset) % total]);
};

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Testimonials
        </p>
        <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          What Professionals Are Saying
        </h2>

<div className="mt-10 grid gap-6 grid-cols-1 sm:grid-cols-3">
              {getVisible().map((t, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-border/60 bg-white p-6 shadow-sm"
            >
              <p className="text-sm leading-7 text-slate-600">
                &ldquo;{t.quote}&rdquo;
              </p>
           <div className="mt-6 flex items-center gap-3">
  <div className="size-11 shrink-0 overflow-hidden rounded-full bg-slate-200">
    <img
      src={t.photo}
      alt={t.name}
      className="size-full object-cover"
    />
  </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.company} &middot; {t.trade}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-white shadow-sm transition-colors hover:bg-primary hover:text-white"
            aria-label="Previous"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`size-2 rounded-full transition-colors ${
                  i === current ? "bg-primary" : "bg-slate-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-white shadow-sm transition-colors hover:bg-primary hover:text-white"
            aria-label="Next"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}