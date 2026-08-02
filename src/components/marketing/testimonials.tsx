"use client";

import { useRef, useState } from "react";

const testimonials = [
  {
    quote: "BuildLink helped us find three electricians within 24 hours. Incredible platform for any GC.",
    name: "John Smith",
    company: "Al Arab Construction",
    trade: "Electrical",
    photo: "https://i.pravatar.cc/150?img=1",
  },
  {
    quote: "We've built our entire subcontractor network through BuildLink. It's saved us weeks of sourcing.",
    name: "Maria Lopez",
    company: "Lopez Builds LLC",
    trade: "Framing",
    photo: "https://i.pravatar.cc/150?img=12",
  },
  {
    quote: "As a plumbing sub, BuildLink connected me with GCs I never would have found on my own.",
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
    quote: "BuildLink's platform is intuitive and fast. We filled five positions in one week.",
    name: "Tom Baker",
    company: "Baker & Sons General",
    trade: "Concrete",
    photo: "https://i.pravatar.cc/150?img=45",
  },
];

const ITEMS = [...testimonials, ...testimonials];

const CARD_WIDTH = 380;   
const CARD_GAP = 24;     
const STEP = CARD_WIDTH + CARD_GAP;

function StarRating() {
  return (
  
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="size-4 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (

    <div
      className="flex flex-col justify-between rounded-2xl border border-border/60 bg-white p-6 shadow-sm shrink-0"
      style={{ width: CARD_WIDTH }}
    >
      <StarRating />
      <p className="text-sm leading-7 text-slate-600 flex-1">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="size-11 shrink-0 overflow-hidden rounded-full bg-slate-200 ring-2 ring-primary/10">
          <img src={t.photo} alt={t.name} className="size-full object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{t.name}</p>
          <p className="text-xs text-slate-500">
            {t.company} &middot; {t.trade}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const loopWidth = testimonials.length * STEP;

  return (
    <section
      id="testimonials"
     className="bg-slate-50 py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Testimonials
        </p>
        <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          What Professionals Are Saying
        </h2>
      </div>

      <div
        className="relative mt-10"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex"
          style={{
            gap: CARD_GAP,
            width: "max-content",
            animation: `infiniteScroll 22s linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {ITEMS.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes infiniteScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${loopWidth}px); }
        }
      `}</style>
    </section>
  );
}