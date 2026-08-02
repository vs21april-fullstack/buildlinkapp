"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "buildlink-cookie-consent";

let listeners: Array<() => void> = [];

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function setConsent(value: "accepted" | "declined") {
  localStorage.setItem(STORAGE_KEY, value);
  listeners.forEach((l) => l());
}

export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORAGE_KEY),
    // Treat the server render as already-consented so the banner only
    // appears after hydration confirms no stored choice exists.
    () => "pending",
  );
  const visible = consent === null;

  const choose = (value: "accepted" | "declined") => {
    setConsent(value);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-2xl flex-col gap-4 rounded-2xl border border-border/60 bg-white p-5 shadow-2xl shadow-navy/20 sm:flex-row sm:items-center sm:gap-5"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary max-sm:hidden">
        <Cookie className="size-5" />
      </span>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        We use cookies to improve your experience and analyze site traffic. By
        clicking &quot;Accept&quot;, you agree to our use of cookies. See our{" "}
        <Link
          href="/#"
          className="font-medium text-primary underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex shrink-0 items-center gap-2.5">
        <Button
          variant="ghost"
          className="rounded-lg text-muted-foreground"
          onClick={() => choose("declined")}
        >
          Decline
        </Button>
        <Button
          className="rounded-lg px-5 font-semibold"
          onClick={() => choose("accepted")}
        >
          Accept
        </Button>
      </div>
    </div>
  );
}
