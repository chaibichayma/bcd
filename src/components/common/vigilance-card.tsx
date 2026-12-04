
import { Hourglass, X, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type VigilanceType = "danger" | "warning" | "info";

export interface VigilanceItem {
  id: string;
  type: VigilanceType;
  title: string;
  description: string;
  action: string;
  href: string;
}

interface VigilanceCardProps {
  items: VigilanceItem[];
  className?: string;
}

const styles = {
  danger: {
    icon: X,
    iconStyle: "bg-red-50 text-red-600",
  },
  warning: {
    icon: Hourglass,
    iconStyle: "bg-amber-50 text-amber-700",
  },
  info: {
    icon: Info,
    iconStyle: "bg-blue-50 text-blue-700",
  },
};

export function VigilanceCard({
  items,
  className,
}: VigilanceCardProps) {
  return (
    <div className={cn("divide-y divide-gray-200", className)}>
      {items.map((alert) => {
        const Icon = styles[alert.type].icon;

        return (
          <div
            key={alert.id}
            className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
          >
            {/* Icône */}
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full",
                styles[alert.type].iconStyle
              )}
            >
              <Icon size={20} />
            </span>

            {/* Texte */}
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-bold leading-6 text-gray-900">
                {alert.title}
              </h3>

              <p className="mt-1 text-lg font-medium leading-6 text-gray-600">
                {alert.description}
              </p>
            </div>

            {/* Action */}
            <a
              href={alert.href}
              className="shrink-0 rounded-lg border border-gray-300 px-4 py-2.5 text-lg font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              {alert.action}
            </a>
          </div>
        );
      })}
    </div>
  );
}
