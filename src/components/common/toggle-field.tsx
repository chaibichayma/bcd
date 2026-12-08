
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface ToggleFieldProps {
  title: string;
  description?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
  variant?: "default" | "minimal";
}

export function ToggleField({
  title,
  description,
  value,
  onChange,
  disabled = false,
  className,
  variant = "default",
}: ToggleFieldProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-5",
        variant === "default" &&
          "rounded-xl border border-gray-200 bg-[#F8F9FC] p-5",
        variant === "minimal" && "border-0 bg-transparent p-0",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        {title && (
          <p className="text-base font-semibold text-[#202A44]">
            {title}
          </p>
        )}

        {description && (
          <p className="mt-1 text-base leading-relaxed text-gray-600">
            {description}
          </p>
        )}
      </div>

      <Switch
        checked={value}
        onCheckedChange={onChange}
        disabled={disabled}
        className={cn(
          "shrink-0",
          variant === "default" && "mt-1"
        )}
      />
    </div>
  );
}
