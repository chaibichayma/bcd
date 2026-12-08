import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WhiteCardFixeProps {
  children: ReactNode;
  className?: string;
}

export function WhiteCardFixe({
  children,
  className,
}: WhiteCardFixeProps) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-[#DDE3ED]",
        "bg-white p-7 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}