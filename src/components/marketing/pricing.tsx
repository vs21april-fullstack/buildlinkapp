import Link from "next/link";
import { Check, Star, Users, ClipboardCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "For subcontractors getting started",
    features: [
      "Basic company profile",
      "Browse open projects",
      "3 proposals per month",
      "In-app messaging",
      "Community support",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing crews that want more work",
    features: [
      "Unlimited proposals",
      "Verified badge",
      "Advanced search filters",
      "Saved searches & project alerts",
      "Priority customer support",
      "Profile analytics",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Premium",
    price: "$99",
    period: "/month",
    description: "For established companies and teams",
    features: [
      "Everything in Pro",
      "Featured placement in search",
      "5 team member seats",
      "10 GB document storage",
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
];

const trust = [
  { icon: Star, value: "4.9/5", label: "Average rating" },
  { icon: Users, value: "5,000+", label: "Active members" },
  { icon: ClipboardCheck, value: "10,000+", label: "Projects completed" },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="reveal-on-scroll mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Simple Pricing For Construction Professionals
          </h2>
          <p className="mt-4 text-muted-foreground">
            No hidden fees. Upgrade when you&apos;re ready.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "reveal-on-scroll relative flex flex-col overflow-visible transition-all duration-300 hover:-translate-y-1",
                plan.featured
                  ? "border-primary shadow-xl shadow-primary/15 lg:scale-[1.04]"
                  : "shadow-sm hover:shadow-lg",
              )}
            >
              {plan.featured && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="pb-0 pt-8 text-center">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
                <p className="mt-5">
                  <span className="text-5xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </p>
              </CardHeader>
              <CardContent className="flex-1 pt-8">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pb-8">
                <Button
                  className="w-full rounded-full"
                  size="lg"
                  variant={plan.featured ? "default" : "outline"}
                  asChild
                >
                  <Link href="/signup">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t pt-12 sm:grid-cols-3">
          {trust.map((item) => (
            <div
              key={item.label}
              className="reveal-on-scroll flex items-center justify-center gap-3"
            >
              <item.icon className="size-6 text-brand-orange" />
              <div>
                <p className="text-xl font-extrabold leading-tight">
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
