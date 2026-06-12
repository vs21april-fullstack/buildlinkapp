import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "0",
    period: null,
    description: "For individuals exploring CrewUp.",
    features: [
      "Basic Profile",
      "Browse Opportunities",
      "Limited Messages",
      "Community Access",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "29",
    period: "/mo",
    description: "For active subcontractors and contractors.",
    features: [
      "Unlimited Searches",
      "Unlimited Messaging",
      "Project Alerts",
      "Featured Profile",
      "Save Contractors",
    ],
    cta: "Start Pro Plan",
    featured: true,
  },
  {
    name: "Business",
    price: "99",
    period: "/mo",
    description: "For growing companies.",
    features: [
      "Unlimited Projects",
      "Team Accounts",
      "Featured Listings",
      "Advanced Search",
      "Priority Support",
    ],
    cta: "Start Business Plan",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden bg-navy-deep py-16 sm:py-20"
    >
      <Image
        src="/images/pricing-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-navy-deep/92" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary brightness-150 saturate-150">
            Pricing
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Simple Pricing For Construction Professionals
          </h2>
          <p className="mt-4 text-white/70">
            No hidden fees. Upgrade when you&apos;re ready.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "reveal-on-scroll flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1",
                plan.featured
                  ? "border-primary shadow-xl shadow-primary/15 lg:scale-[1.02]"
                  : "border-border/60 shadow-sm hover:shadow-lg",
              )}
            >
              {plan.featured && (
                <div className="bg-primary py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
                  Most Popular
                </div>
              )}
              <div className="flex flex-1 flex-col p-7 pt-8">
                <div className="text-center">
                  <h3
                    className={cn(
                      "text-sm font-bold uppercase tracking-widest",
                      plan.featured ? "text-primary" : "text-foreground",
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p className="mt-4">
                    <span className="align-top text-2xl font-bold">$</span>
                    <span className="text-5xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-lg font-medium text-muted-foreground">
                        {plan.period}
                      </span>
                    )}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="size-4 shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={cn(
                    "mt-8 w-full rounded-xl font-semibold",
                    !plan.featured &&
                      "border-primary/60 bg-white text-primary hover:bg-primary/5 hover:text-primary",
                  )}
                  size="lg"
                  variant={plan.featured ? "default" : "outline"}
                  asChild
                >
                  <Link href="/signup">{plan.cta}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
