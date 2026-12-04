
import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImportSuccessProps {
  title: string;
  description: string;
  actions?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function ImportSuccess({
  title,
  description,
  actions,
  icon,
  className,
}: ImportSuccessProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#DCE1EA] bg-white p-5 sm:p-6",
        className
      )}
    >
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C9CFDA] px-6 py-10 text-center">
        <div className="flex size-[72px] items-center justify-center rounded-2xl bg-[#EEF1F7] text-[#303A75]">
          {icon ?? <CircleCheck size={30} />}
        </div>

        <h2 className="mt-5 text-2xl font-bold text-[#202A44]">
          {title}
        </h2>

        <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#596579]">
          {description}
        </p>

        {actions && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
