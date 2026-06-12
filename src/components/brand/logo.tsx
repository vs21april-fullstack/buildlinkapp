import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoVariant = "dark" | "light";

export function LogoMark({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        // The mark's black "C" needs a light surface on dark backgrounds.
        variant === "light" && "rounded-lg bg-white p-1",
        "size-9",
        className,
      )}
    >
      <Image
        src="/brand/crewup-mark.png"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className="size-full object-contain"
      />
    </span>
  );
}

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark variant={variant} />
      <span
        className={cn(
          "text-xl font-extrabold tracking-tight",
          variant === "dark" ? "text-foreground" : "text-white",
        )}
      >
        CREW
        <span
          className={cn(
            "text-primary",
            variant === "light" && "brightness-150 saturate-150",
          )}
        >
          UP
        </span>
      </span>
    </span>
  );
}
