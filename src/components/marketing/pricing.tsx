"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Building2, HardHat } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const gcPlans = [
  {
    name: "Starter",
    price: "0",
    period: "/mo",
    description: "Perfect for trying BuildLink.",
    features: [
      "Company Profile",
      "Post 1 Project",
      "Browse Subcontractors",
      "Receive Bid Requests",
      "Basic Messaging",
      "Community Access",
    ],
    cta: "Start Free",
    ctaVariant: "outline" as const,
    featured: false,
    featuredColor: "text-green-600",
    everythingInColor: "",
    tickBg: "bg-green-100",
    tickColor: "text-green-600",
    buttonClass: "border-green-500 text-green-600 hover:bg-green-50",
  },
  {
    name: "Professional",
    price: "99",
    period: "/mo",
    description: "For contractors managing active projects.",
    everythingIn: "Starter",
    features: [
      "Unlimited Projects",
      "Unlimited Bid Invitations",
      "Unlimited Messaging",
      "Advanced Search Filters",
      "Team Members (10)",
      "Project Management",
      "Saved Subcontractors",
      "Vendor Directory",
      "Priority Support",
    ],
    cta: "Start Professional",
    ctaVariant: "default" as const,
    featured: true,
    featuredColor: "text-primary",
    everythingInColor: "text-primary",
    tickBg: "bg-primary/10",
    tickColor: "text-primary",
    buttonClass: "",
  },
  {
    name: "Enterprise",
    price: "299",
    period: "/mo",
    description: "Built for larger contracting companies.",
    everythingIn: "Professional",
    features: [
      "Unlimited Team Members",
      "Multiple Office Locations",
      "Unlimited Document Storage",
      "Advanced Reporting",
      "Approval Workflows",
      "API Access",
      "SSO Authentication",
      "Dedicated Account Manager",
      "White Label Portal",
      "Custom Integrations",
    ],
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    featured: false,
    featuredColor: "text-purple-600",
    everythingInColor: "text-purple-600",
    tickBg: "bg-purple-100",
    tickColor: "text-purple-600",
    buttonClass: "border-purple-500 text-purple-600 hover:bg-purple-50",
  },
];

const subPlans = [
  {
    name: "Starter",
    price: "0",
    period: "/mo",
    description: "For subcontractors looking for work.",
    features: [
      "Create Company Profile",
      "Browse Opportunities",
      "Apply to 10 Projects/Month",
      "Basic Messaging",
      "Community Access",
      "Ratings & Reviews",
      "Mobile App Access",
    ],
    cta: "Get Started Free",
    ctaVariant: "outline" as const,
    featured: false,
    featuredColor: "text-green-600",
    everythingInColor: "",
    tickBg: "bg-green-100",
    tickColor: "text-green-600",
    buttonClass: "border-green-500 text-green-600 hover:bg-green-50",
  },
  {
    name: "Pro",
    price: "29",
    period: "/mo",
    description: "For subcontractors actively bidding and growing.",
    everythingIn: "Starter",
    features: [
      "Unlimited Bid Applications",
      "Unlimited Messaging",
      "Instant Bid Notifications",
      "Save Contractors",
      "Featured Company Profile",
      "Portfolio & Certifications",
      "Team Members (up to 5)",
      "Calendar Integration",
      "Priority Support",
    ],
    cta: "Upgrade to Pro",
    ctaVariant: "default" as const,
    featured: true,
    featuredColor: "text-primary",
    everythingInColor: "text-primary",
    tickBg: "bg-primary/10",
    tickColor: "text-primary",
    buttonClass: "",
  },
  {
    name: "Elite",
    price: "79",
    period: "/mo",
    description: "For established subcontractors.",
    everythingIn: "Pro",
    features: [
      "Unlimited Team Members",
      "Premium Search Placement",
      "AI Bid Matching",
      "CRM Tools",
      "Proposal Templates",
      "Analytics Dashboard",
      "Company Verification Badge",
      "API Integrations",
      "Dedicated Success Manager",
    ],
    cta: "Go Elite",
    ctaVariant: "outline" as const,
    featured: false,
    featuredColor: "text-purple-600",
    everythingInColor: "text-purple-600",
    tickBg: "bg-purple-100",
    tickColor: "text-purple-600",
    buttonClass: "border-purple-500 text-purple-600 hover:bg-purple-50",
  },
];

const trustBadges = [
  {
    icon: (
      <svg
        className="size-5 text-primary shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
    title: "No hidden fees",
    subtitle: "Cancel anytime",
  },
  {
    icon: (
      <svg
        className="size-5 text-primary shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    title: "Secure & trusted",
    subtitle: "Your data is safe with us",
  },
  {
    icon: (
      <svg
        className="size-5 text-primary shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
    title: "Support that cares",
    subtitle: "Real people, real help",
  },
  {
    icon: (
      <svg
        className="size-5 text-primary shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
    title: "Built for contracting",
    subtitle: "By contractors, for contractors",
  },
];

export function Pricing() {
  const [activeTab, setActiveTab] = useState<"gc" | "sub">("gc");
  const plans = activeTab === "gc" ? gcPlans : subPlans;

  return (
    <section id="pricing" className="bg-white py-10">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Simple Pricing for Contracting Professionals
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Choose your account type to see pricing that fits your needs.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="mt-5 flex justify-center">
          <div className="flex rounded-full border border-slate-200 bg-slate-100 p-1">
            <button
              onClick={() => setActiveTab("gc")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
                activeTab === "gc"
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900",
              )}
            >
              <HardHat className="size-3.5" />
              General Contractor
            </button>
            <button
              onClick={() => setActiveTab("sub")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
                activeTab === "sub"
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900",
              )}
            >
              <Building2 className="size-3.5" />
              Subcontractor
            </button>
          </div>
        </div>

        <div className="relative mt-2 flex justify-center">
          <p className="flex items-center justify-center gap-1 text-xs font-medium text-primary">
            {activeTab === "gc" && (
              <svg
                className="size-4 shrink-0"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 17 C16 17, 6 17, 5 10" />
                <path d="M5 10 L3 14" />
                <path d="M5 10 L9 10" />
              </svg>
            )}
            Pricing for{" "}
            {activeTab === "gc" ? "General Contractors" : "Subcontractors"}
            {activeTab === "sub" && (
              <svg
                className="size-4 shrink-0"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 17 C4 17, 14 17, 15 10" />
                <path d="M15 10 L17 14" />
                <path d="M15 10 L11 10" />
              </svg>
            )}
          </p>
        </div>

        {/* Plans */}
        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300",
                plan.featured
                  ? "border-primary shadow-lg shadow-primary/10 lg:scale-[1.02]"
                  : "border-slate-200 shadow-sm hover:-translate-y-0.5 hover:shadow-md",
              )}
            >
              {plan.featured && (
                <div className="bg-primary py-1 text-center text-[10px] font-bold uppercase tracking-widest text-white">
                  Most Popular
                </div>
              )}

              <div className="flex flex-1 flex-col px-5 py-5">
                {/* Plan name & price */}
                <div className="text-center">
                  <h3
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-widest",
                      plan.featuredColor,
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p className="mt-2.5 flex items-baseline justify-center gap-0.5">
                    <span className="text-base font-bold text-slate-900">
                      $
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                      {plan.price}
                    </span>
                    <span className="ml-0.5 text-xs font-medium text-slate-500">
                      {plan.period}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {plan.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="my-4 border-t border-slate-100" />

                {/* Features */}
                <ul className="flex-1 space-y-2">
                  {"everythingIn" in plan && plan.everythingIn && (
                    <li
                      className={cn(
                        "mb-2 text-xs font-semibold",
                        plan.everythingInColor || "text-primary",
                      )}
                    >
                      Everything in {plan.everythingIn}, plus:
                    </li>
                  )}
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded-full",
                          plan.tickBg,
                        )}
                      >
                        <Check className={cn("size-2.5", plan.tickColor)} />
                      </span>
                      <span className="text-xs text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className={cn(
                    "mt-5 h-9 w-full rounded-lg text-xs font-semibold",
                    plan.buttonClass,
                  )}
                  size="sm"
                  variant={plan.ctaVariant}
                  asChild
                >
                  <Link
                    href={`/signup?type=${activeTab === "gc" ? "contractor" : "subcontractor"}`}
                  >
                    {plan.cta}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 px-6 py-5 lg:grid-cols-4">
          {" "}
          {trustBadges.map((badge) => (
            <div key={badge.title} className="flex items-start gap-2">
              <div className="mt-0.5 shrink-0">{badge.icon}</div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900">
                  {badge.title}
                </p>
                <p className="text-[11px] leading-snug text-slate-500">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-4 text-center text-xs text-slate-400">
          All plans include access to BuildLink&apos;s core platform and community.
        </p>
      </div>
    </section>
  );
}
