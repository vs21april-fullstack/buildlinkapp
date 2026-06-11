import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <Logo />
      <div>
        <h1 className="text-2xl font-bold">Dashboard coming soon</h1>
        <p className="mt-2 text-muted-foreground">
          The CrewUp dashboard is being built as part of Milestone 1.
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}
