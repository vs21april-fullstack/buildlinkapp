import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Download,
  FileQuestion,
  MessageCircle,
  Plus,
  RotateCcw,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AccountOverviewCard } from "./account-overview-card";
import { SettingsSidebar, type HelpLink } from "./settings-sidebar";

const paymentMethods = [
  { brand: "Visa", last4: "4242", expires: "12/26", isDefault: true },
  { brand: "Mastercard", last4: "8835", expires: "08/25", isDefault: false },
];

const billingHistory = [
  { date: "Apr 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Mar 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Feb 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
  { date: "Jan 15, 2026", description: "Pro Plan — Monthly Subscription", amount: "$49.00", status: "Paid" },
];

const planUsage = [
  { label: "Active Projects", used: 12, limit: "Unlimited", percent: 35 },
  { label: "Team Members", used: 3, limit: "5", percent: 60 },
  { label: "Storage", used: 2.4, limit: "10 GB", percent: 24 },
];

const planFeatures = [
  "Unlimited projects",
  "Advanced search filters",
  "Priority customer support",
  "Team management tools",
];

const billingHelpLinks: HelpLink[] = [
  { icon: FileQuestion, label: "Billing FAQ" },
  { icon: MessageCircle, label: "Contact Billing Team" },
  { icon: CreditCard, label: "Update Billing Information" },
  { icon: RotateCcw, label: "Request a Refund" },
];

function BrandMark({ brand }: { brand: string }) {
  if (brand === "Visa") {
    return (
      <span className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md bg-[#1A1F71] text-[11px] font-bold tracking-widest text-white italic">
        VISA
      </span>
    );
  }
  if (brand === "Mastercard") {
    return (
      <span className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md border bg-white">
        <span className="size-4 rounded-full bg-red-500" />
        <span className="-ml-2 size-4 rounded-full bg-amber-400 opacity-90" />
      </span>
    );
  }
  return (
    <span className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md bg-navy text-white">
      <CreditCard className="size-4" />
    </span>
  );
}

function usageDisplay(item: (typeof planUsage)[number]) {
  if (item.limit === "Unlimited") return `${item.used} / Unlimited`;
  if (item.label === "Storage") return `${item.used} GB / ${item.limit}`;
  return `${item.used} of ${item.limit}`;
}

export function BillingTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Billing &amp; Subscription</CardTitle>
            <CardDescription>
              Manage your subscription plan, payment methods, and billing history.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 rounded-xl border border-primary/30 bg-accent/40 p-5 sm:flex-row sm:items-start">
              <div className="flex-1">
                <Badge className="rounded-full">Current Plan</Badge>
                <p className="mt-2 text-lg font-bold">Pro Plan</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  $49/month · Billed monthly · Next billing date: May 15, 2026
                </p>
                <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {planFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button className="shrink-0">Manage Plan</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {paymentMethods.map((method) => (
              <div
                key={method.last4}
                className="flex items-center gap-3 rounded-xl border p-4"
              >
                <BrandMark brand={method.brand} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    {method.brand} ending in {method.last4}
                    {method.isDefault && (
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-blue-50 text-blue-700"
                      >
                        Default
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Expires {method.expires}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  Edit
                </Button>
              </div>
            ))}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Plus className="size-4" />
              Add Payment Method
            </button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Billing History</CardTitle>
            <CardAction>
              <button
                type="button"
                className="text-sm font-medium text-primary hover:underline"
              >
                View All Invoices
              </button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {billingHistory.map((invoice) => (
                  <TableRow key={invoice.date}>
                    <TableCell className="whitespace-nowrap">{invoice.date}</TableCell>
                    <TableCell className="max-w-44 truncate text-muted-foreground">
                      {invoice.description}
                    </TableCell>
                    <TableCell className="font-medium">{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-emerald-50 text-emerald-700"
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        <Download className="size-3.5" />
                        Download
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="mt-4 border-t pt-4 text-sm text-muted-foreground">
              Need help with billing?{" "}
              <button
                type="button"
                className="font-medium text-primary hover:underline"
              >
                Contact our billing team
              </button>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <AccountOverviewCard />
        <SettingsSidebar helpLinks={billingHelpLinks}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Plan Usage</CardTitle>
              <CardDescription className="text-xs">
                Resets on May 15, 2026
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {planUsage.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{usageDisplay(item)}</span>
                  </div>
                  {item.limit !== "Unlimited" && (
                    <Progress value={item.percent} className="mt-1.5 h-2" />
                  )}
                </div>
              ))}
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View Usage Details
                <ArrowRight className="size-3.5" />
              </button>
            </CardContent>
          </Card>
        </SettingsSidebar>
      </div>
    </div>
  );
}
