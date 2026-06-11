import { CheckCircle2, CreditCard, Download, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { billingHistory, paymentMethods, planUsage } from "@/lib/mock-data";

const planPerks = [
  "Unlimited projects",
  "Advanced search filters",
  "Priority customer support",
  "5 team member seats",
  "10 GB document storage",
];

export function BillingTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Billing & Subscription</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 rounded-xl border border-primary/30 bg-accent/40 p-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="flex items-center gap-2">
                  <span className="text-lg font-bold">Pro Plan</span>
                  <Badge className="rounded-full">Active</Badge>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  $49/month · Billed monthly · Next billing date: May 15, 2026
                </p>
                <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {planPerks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-3.5 text-primary" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
              <Button variant="outline" className="shrink-0">
                Manage Plan
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Payment Methods</CardTitle>
            <Button variant="outline" size="sm">
              <Plus className="size-3.5" />
              Add Payment Method
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {paymentMethods.map((method) => (
              <div
                key={method.last4}
                className="flex items-center gap-3 rounded-xl border p-4"
              >
                <span className="flex h-9 w-12 items-center justify-center rounded-md bg-navy text-white">
                  <CreditCard className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    {method.brand} ending in {method.last4}
                    {method.isDefault && (
                      <Badge variant="secondary" className="rounded-full">
                        Default
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Expires {method.expires}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Billing History</CardTitle>
            <Button variant="ghost" size="sm">
              View All Invoices
            </Button>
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
                      <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="size-3.5" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Plan Usage</CardTitle>
            <p className="text-xs text-muted-foreground">Resets on May 15, 2026</p>
          </CardHeader>
          <CardContent className="space-y-5">
            {planUsage.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">
                    {item.used} / {item.limit}
                  </span>
                </div>
                <Progress value={item.percent} className="mt-1.5 h-2" />
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full rounded-full">
              View Usage Details
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
