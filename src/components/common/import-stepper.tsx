
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImportStep {
  id: number;
  label: string;
}

interface ImportStepperProps {
  steps: ImportStep[];
  currentStep: number;
  onStepClick?: (step: number) => void;
  className?: string;
}

export function ImportStepper({
  steps,
  currentStep,
  onStepClick,
  className,
}: ImportStepperProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {steps.map((step) => {
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onStepClick?.(step.id)}
            disabled={!onStepClick}
            className={cn(
              "flex h-[50px] items-center gap-3 rounded-full px-4",
              "text-base font-semibold transition-colors",
              isActive
                ? "bg-[#303A75] text-white"
                : "bg-[#E9ECF4] text-[#596579]",
              !onStepClick && "cursor-default"
            )}
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                isCompleted
                  ? "bg-[#15966B] text-white"
                  : isActive
                    ? "bg-white text-[#303A75]"
                    : "bg-white text-[#596579]"
              )}
            >
              {isCompleted ? <Check size={18} /> : step.id}
            </span>

            {step.label}
          </button>
        );
      })}
    </div>
  );
}
