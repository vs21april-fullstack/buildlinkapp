"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Find Work", href: "#find-work" },
  { label: "Find Contractors", href: "#find-contractors" },
  { label: "Pricing", href: "#pricing" },
  {
    label: "Resources",
    href: "#resources",
    chevron: true,
    dropdown: [
      { label: "Help Center", href: "#help-center" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Success Stories", href: "#testimonials" },
      { label: "Community", href: "#community" },
      { label: "Log In", href: "/login" },
    ],
  },
];

export function Navbar() {
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="BuildLink home">
          <Logo className="[&_span:first-child]:size-11 [&_span:last-child>span:first-child]:text-[2.1rem]" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setResourcesOpen((o) => !o)}
className="flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 cursor-pointer"                >
                  {link.label}
                  <ChevronDown
                    className={`size-3.5 transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
                  />
                </button>

               {resourcesOpen && (
  <div className="absolute left-0 top-full mt-3 w-48 rounded-2xl border border-emerald-100 bg-white py-2 shadow-xl shadow-emerald-900/10 ring-1 ring-black/5">
   
    {link.dropdown.map((item) => (
      <Link
        key={item.label}
        href={item.href}
        onClick={() => setResourcesOpen(false)}
        className="group flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-emerald-50 hover:text-emerald-700"
      >
        <span className="size-1.5 rounded-full bg-emerald-200 transition-colors group-hover:bg-emerald-500" />
        {item.label}
      </Link>
    ))}
  </div>
)}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" className="font-semibold text-slate-800" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button
            className="h-10 rounded-xl px-6 font-semibold shadow-sm shadow-primary/20"
            asChild
          >
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label}>
                    <p className="px-3 py-2.5 text-sm font-semibold text-foreground">
                      {link.label}
                    </p>
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block rounded-md px-6 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
              <Button variant="outline" asChild>
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}