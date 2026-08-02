"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { LogoMark } from "@/components/brand/logo";
import { navItems } from "@/components/app/nav-items";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

// Fail soft when Supabase env vars are not configured, matching proxy.ts.
const hasSupabaseEnv = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    onNavigate?.();
    if (hasSupabaseEnv) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex h-full flex-col bg-navy text-sidebar-foreground">
      <Link
        href="/"
        className="flex items-center gap-2.5 px-5 py-5"
        onClick={onNavigate}
      >
        <LogoMark variant="light" className="size-8 rounded-lg" />
        <span className="text-lg font-extrabold tracking-tight text-white">
          CREW<span className="text-primary brightness-150">UP</span>
        </span>
      </Link>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "text-white/60 hover:bg-white/10 hover:text-white",
              )}
            >
              <item.icon className="size-4.5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut className="size-4.5" />
          Log Out
        </button>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 lg:block">
      <SidebarNav />
    </aside>
  );
}
