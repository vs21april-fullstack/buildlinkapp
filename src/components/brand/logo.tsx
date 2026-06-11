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
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("size-9", className)}
    >
      <rect
        width="40"
        height="40"
        rx="10"
        fill={variant === "dark" ? "var(--navy)" : "#ffffff"}
      />
      <path
        d="M12 26 L20 14 L28 26"
        stroke="var(--brand-orange)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 30 L20 22 L25.5 30"
        stroke="oklch(0.62 0.21 262.7)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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
