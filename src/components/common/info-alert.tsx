
import type { ReactNode } from "react";
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type InfoAlertVariant = "info" | "success" | "warning" | "error";

interface InfoAlertProps {
  variant?: InfoAlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

const variantStyles: Record<InfoAlertVariant, string> = {
  info: "bg-[#EAF2FC] text-[#30416F]",
  success: "bg-green-50 text-green-800",
  warning: "bg-amber-50 text-amber-800",
  error: "bg-red-50 text-red-800",
};

const variantIcons: Record<InfoAlertVariant, ReactNode> = {
  info: <Info className="h-5 w-5" />,
  success: <CheckCircle2 className="h-5 w-5" />,
  warning: <AlertTriangle className="h-5 w-5" />,
  error: <XCircle className="h-5 w-5" />,
};

export function InfoAlert({
  variant = "info",
  title,
  children,
  className,
  icon,
}: InfoAlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-center gap-3 rounded-xl px-5 py-4",
        variantStyles[variant],
        className
      )}
    >
      {icon !== null && (
  <span className="shrink-0 self-center">
    {icon ?? variantIcons[variant]}
  </span>
)}

      <div className="min-w-0">
        {title && (
          <p className="mb-1 font-semibold">{title}</p>
        )}
        <div className="text-base leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
