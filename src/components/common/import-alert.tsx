
import type { ReactNode } from "react";
import {
  AlertTriangle,
  CircleCheck,
  Info,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ImportAlertVariant = "warning" | "error" | "success" | "info";

interface ImportAlertProps {
  variant?: ImportAlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const alertStyles: Record<
  ImportAlertVariant,
  { container: string; icon: string; Icon: typeof AlertTriangle }
> = {
  warning: {
    container: "border-[#F3D99A] bg-[#FFF7E2] text-[#765A13]",
    icon: "text-[#946F12]",
    Icon: AlertTriangle,
  },
  error: {
    container: "border-red-200 bg-red-50 text-red-800",
    icon: "text-red-600",
    Icon: XCircle,
  },
  success: {
    container: "border-green-200 bg-green-50 text-green-800",
    icon: "text-green-600",
    Icon: CircleCheck,
  },
  info: {
    container: "border-blue-200 bg-blue-50 text-blue-800",
    icon: "text-blue-600",
    Icon: Info,
  },
};

export function ImportAlert({
  variant = "info",
  title,
  children,
  className,
}: ImportAlertProps) {
  const config = alertStyles[variant];
  const Icon = config.Icon;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-5",
        config.container,
        className
      )}
    >
      <Icon size={22} className={cn("mt-0.5 shrink-0", config.icon)} />

      <div className="text-base leading-relaxed">
        {title && (
          <p className="mb-1 font-bold">{title}</p>
        )}

        <div>{children}</div>
      </div>
    </div>
  );
}
