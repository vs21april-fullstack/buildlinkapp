import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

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
      <div className="relative hidden flex-col justify-between overflow-hidden bg-navy p-12 text-white lg:flex">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 size-96 rounded-full bg-brand-orange/20 blur-3xl"
        />

        <Link href="/" className="relative">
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
          <p className="mt-4 leading-relaxed text-white/70">
            The marketplace connecting general contractors with trusted
            subcontractors nationwide.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="size-5 shrink-0 text-brand-orange" />
                <span className="text-white/90">{item}</span>
              </li>
            ))}
          </ul>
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
