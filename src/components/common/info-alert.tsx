
import type { ReactNode } from "react";
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type AlertType = "info" | "success" | "warning" | "danger";

interface InfoAlertProps {
  type?: AlertType;
  icon?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}

const alertStyles: Record<AlertType, string> = {
  info: "bg-[#EAF2FC] text-[#30416F]",
  success: "bg-[#E8F5EF] text-[#087443]",
  warning: "bg-[#FFF7E6] text-[#946200]",
  danger: "bg-[#FDEBEC] text-[#B42332]",
};

const defaultIcons: Record<AlertType, ReactNode> = {
  info: <Info size={21} />,
  success: <CheckCircle2 size={21} />,
  warning: <AlertTriangle size={21} />,
  danger: <XCircle size={21} />,
};

export function InfoAlert({
  type = "info",
  icon,
  description,
  children,
  className,
}: InfoAlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex w-full min-w-0 items-center gap-3 rounded-xl px-5 py-4",
        alertStyles[type],
        className
      )}
    >
      <span className="shrink-0">
        {icon ?? defaultIcons[type]}
      </span>

      <div className="min-w-0 flex-1 text-base leading-relaxed">
        {children ?? description}
      </div>
    </div>
  );
}
