
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MessageVariant = "received" | "sent";

interface MessageProps {
  sender: string;
  content: string;
  date: string;
  variant?: MessageVariant;
  actions?: ReactNode;
  className?: string;
}

export function Message({
  sender,
  content,
  date,
  variant = "received",
  actions,
  className,
}: MessageProps) {
  const isSent = variant === "sent";

  return (
    <div
      className={cn(
        "w-full max-w-[650px] rounded-2xl px-4 py-4",
        isSent
          ? "ml-auto border border-[#E8BFC3] bg-[#FCEBED]"
          : "mr-auto bg-[#F0F3FA]",
        className
      )}
    >
      <p className="mb-2 text-lg font-bold text-[#202A44]">
        {sender}
      </p>

      <p className="whitespace-pre-line text-lg leading-8 text-[#596579]">
        {content}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-lg text-[#667085]">{date}</span>

        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
