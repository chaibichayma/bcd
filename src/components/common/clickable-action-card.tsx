
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ClickableActionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function ClickableActionCard({
  title,
  description,
  icon,
  onClick,
  className,
  disabled = false,
}: ClickableActionCardProps) {
  const isDisabled = disabled || !onClick;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg",
        "border border-[#D1D5DB] bg-white px-4 py-3.5",
        "text-left transition-colors",
        !isDisabled && [
          "cursor-pointer hover:border-[#303A75]",
          "hover:bg-[#F9FAFC]",
          "focus-visible:outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#303A75]",
        ],
        isDisabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <span className="shrink-0 text-[#596579]">
        {icon}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold leading-6 text-[#475467]">
          {title}
        </span>

        <span className="mt-0.5 block text-sm leading-5 text-[#667085]">
          {description}
        </span>
      </span>
    </button>
  );
}
