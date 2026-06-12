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
    <Image
      src={
        variant === "dark"
          ? "/brand/crewup-horizontal-dark.png"
          : "/brand/crewup-horizontal-light.png"
      }
      alt="CrewUp — a Robb Building Materials co."
      width={1280}
      height={240}
      className={cn("h-9 w-auto", className)}
    />
  );
}
