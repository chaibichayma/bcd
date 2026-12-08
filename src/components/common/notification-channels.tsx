
import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export interface NotificationChannelOption {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: ReactNode;
}

interface NotificationChannelsProps {
  options: NotificationChannelOption[];
  className?: string;
}

export function NotificationChannels({
  options,
  className = "",
}: NotificationChannelsProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {options.map((option) => (
        <label
          key={option.id}
          htmlFor={option.id}
          className="flex cursor-pointer items-center gap-3"
        >
          <Checkbox
            id={option.id}
            checked={option.checked}
            onCheckedChange={(checked: boolean | "indeterminate") =>
  option.onChange(checked === true)
}
            className="size-5 border-[#303A75] data-[state=checked]:border-[#303A75] data-[state=checked]:bg-[#303A75]"
          />

          <span className="text-lg text-[#48566A]">
            {option.label}
            {option.description}
          </span>
        </label>
      ))}
    </div>
  );
}
