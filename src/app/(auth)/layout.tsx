import Image from "next/image";
import Link from "next/link";
import { CircleCheck } from "lucide-react";

import { Logo } from "@/components/brand/logo";

const highlights = [
  "5,000+ verified contractors and subcontractors",
  "Post projects and get proposals in hours",
  "Direct messaging with crews you can trust",
];

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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

          <figure className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            <blockquote className="text-sm leading-relaxed text-white/90">
              &ldquo;CrewUp keeps our pipeline full. We found three reliable
              crews in our first week and haven&apos;t slowed down since.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <Image
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop"
                alt="Mike Reynolds"
                width={36}
                height={36}
                className="size-9 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold">Mike Reynolds</p>
                <p className="text-xs text-white/60">
                  General Contractor, Reynolds Construction
                </p>
              </div>
            </figcaption>
          </figure>
        </div>

        <p className="relative text-sm text-white/50">
          © {new Date().getFullYear()} CrewUp. All rights reserved.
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
