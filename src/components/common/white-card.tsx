
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WhiteCardProps {
  children?: ReactNode;
  className?: string;
}

export function WhiteCard({ children, className }: WhiteCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#DDE3ED] bg-white p-7 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}
