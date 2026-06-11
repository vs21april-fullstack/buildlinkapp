import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <Card className="mt-6">
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
            <Construction className="size-7" />
          </span>
          <div>
            <h2 className="text-lg font-semibold">Coming in the next milestone</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
              {description}
            </p>
          </div>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="size-4" />
              Back to Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
