
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconTextProps {
  icon: LucideIcon;
  title: string;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export function IconText({
  icon: Icon,
  title,
  className,
  iconClassName,
  textClassName,
}: IconTextProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-lg text-[#596579]",
        className
      )}
    >
      <Icon
        size={20}
        className={cn("shrink-0 text-[#781C1C]", iconClassName)}
      />

      <span className={cn("font-medium", textClassName)}>
        {title}
      </span>
    </div>
  );
}
