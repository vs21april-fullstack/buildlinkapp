import { Hammer } from "lucide-react";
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
        "flex items-center justify-center rounded-xl size-9 shrink-0 shadow-sm transition-transform duration-200 hover:scale-105",
        variant === "light" ? "bg-white text-emerald-900" : "bg-emerald-600 text-white",
        className,
      )}
    >
      <Hammer className="size-5" />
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
    <div className={cn("flex items-center gap-2.5 select-none font-bold", className)}>
      <LogoMark variant={variant} />
      <span
        className={cn(
          "text-xl font-black tracking-tight",
          variant === "light" ? "text-white" : "text-slate-900"
        )}
      >
        Build<span className="text-amber-500 font-extrabold">Link</span>
      </span>
    </div>
  );
}
