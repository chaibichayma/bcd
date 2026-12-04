
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ActionCardProps {
  title: string;
  description: string;
  count: number | string;
  icon: ReactNode;
  href: string;
  className?: string;
}

export function ActionCard({
  title,
  description,
  count,
  icon,
  href,
  className,
}: ActionCardProps) {
  return (
    <Link
      to={href}
      className={cn(
        "group flex flex-col rounded-2xl border border-gray-200 bg-white p-5",
        "transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
    >
      {/* Icon and Count */}
      <div className="mb-3 flex items-center justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDF2FA] text-[#303A75]">
          {icon}
        </span>

        <span className="flex items-center gap-1">
          <strong className="text-4xl font-bold text-gray-900">
            {count}
          </strong>

          <ChevronRight
            size={27}
            className="text-gray-600 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-1 text-lg font-semibold leading-7 text-gray-600">
        {description}
      </p>
    </Link>
  );
}
