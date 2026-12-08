
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InfoNoteProps {
  message: ReactNode;
  variant?: "default" | "muted";
  className?: string;
}

export function InfoNote({
  message,
  variant = "default",
  className,
}: InfoNoteProps) {
  return (
    <div
      className={cn(
        "text-base leading-7",
        variant === "default" && "text-[#667085]",
        variant === "muted" && "text-[#98A2B3]",
        className
      )}
    >
      {message}
    </div>
  );
}
