import { Fragment } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const steps = ["Posted", "Proposals", "Under Review", "Hired"] as const;

type StepLabel = (typeof steps)[number];

export function StatusStepper({
  currentStep,
  sublabels,
  className,
}: {
  /** 1 Posted, 2 Proposals, 3 Under Review, 4 Hired */
  currentStep: number;
  sublabels?: Partial<Record<StepLabel, string>>;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start", className)}>
      {steps.map((label, i) => {
        const stepNumber = i + 1;
        const done = stepNumber < currentStep;
        const active = stepNumber === currentStep;
        const sublabel = sublabels?.[label];
        return (
          <Fragment key={label}>
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  "mx-1 mt-3.5 h-px min-w-3 flex-1",
                  stepNumber <= currentStep ? "bg-primary" : "bg-border",
                )}
              />
            )}
            <div className="flex shrink-0 flex-col items-center gap-1.5 text-center">
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                  done || active
                    ? "bg-primary text-white"
                    : "border bg-background text-muted-foreground",
                )}
              >
                {done ? <Check className="size-3.5" /> : stepNumber}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold",
                  done || active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
              {sublabel && (
                <span className="-mt-1 text-[11px] text-muted-foreground">
                  {sublabel}
                </span>
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
