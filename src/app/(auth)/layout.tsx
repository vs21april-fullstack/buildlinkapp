"use client";

import Image from "next/image";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useEffect, useState } from "react";

const highlights = [
  "5,000+ verified contractors and subcontractors",
  "Post projects and get proposals in hours",
  "Direct messaging with crews you can trust",
];

const testimonials = [
  {
    quote: "BuildLink keeps our pipeline full. We found three reliable crews in our first week and haven't slowed down since.",
    name: "Mike Reynolds",
    title: "General Contractor, Reynolds Construction",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop",
  },
  {
    quote: "We posted a project at 9am and had five qualified subs reach out by noon. Nothing else comes close.",
    name: "Sarah Mitchell",
    title: "Project Manager, Mitchell Builds",
    photo: "https://i.pravatar.cc/150?img=47",
  },
  {
    quote: "As a subcontractor, BuildLink gave me visibility I never had before. My schedule has been full for months.",
    name: "Derek Johnson",
    title: "Plumbing Contractor, Johnson Plumbing Co.",
    photo: "https://i.pravatar.cc/150?img=23",
  },
  {
    quote: "The verification system means I only deal with serious, credentialed subs. It's saved us so much time vetting.",
    name: "Tom Baker",
    title: "Owner, Baker & Sons General",
    photo: "https://i.pravatar.cc/150?img=45",
  },
  {
    quote: "BuildLink helped us find three electricians within 24 hours. Incredible platform for any GC.",
    name: "John Smith",
    title: "Site Supervisor, Al Arab Construction",
    photo: "https://i.pravatar.cc/150?img=1",
  },
];

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % testimonials.length);
        setVisible(true);
      }, 1000);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[current];

  return (
    <div className="grid min-h-screen flex-1 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex">
        <Image
          src="/images/auth-side.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="50vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy-deep/80 to-navy-deep/95"
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/25 blur-3xl"
        />
        <Link href="/" className="relative w-fit">
          <Logo variant="light" />
        </Link>
        <div className="relative max-w-md">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight">
            Build Better.
            <br />
            <span className="text-primary brightness-150 saturate-150">
              Together.
            </span>
          </h1>
          <p className="mt-4 leading-relaxed text-white/80">
            The marketplace connecting general contractors with trusted
            subcontractors nationwide.
          </p>
          <ul className="mt-8 space-y-3.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <CircleCheck className="size-5 shrink-0 text-primary brightness-150 saturate-150" />
                <span className="font-medium text-white/90">{item}</span>
              </li>
            ))}
          </ul>

          {/* Fading testimonial */}
          <figure
            className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease-in-out",
              minHeight: "160px",
            }}
          >
            <blockquote className="text-sm leading-relaxed text-white/90">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <img
                src={t.photo}
                alt={t.name}
                className="size-9 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-white/60">{t.title}</p>
              </div>
            </figcaption>
          </figure>

          {/* Dot indicators */}
          <div className="mt-4 flex justify-center gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setVisible(false); setTimeout(() => { setCurrent(i); setVisible(true); }, 500); }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-6 bg-primary brightness-150" : "w-1.5 bg-white/30"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <p className="relative text-sm text-white/50">
            &copy; {new Date().getFullYear()} BuildLink.{" "}
            <a
              href="https://robbm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-white"
            >
              A Robb Building Materials Co.
            </a>{" "}
            All rights reserved.
          </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center bg-white px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-block lg:hidden">
            <Logo />
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}