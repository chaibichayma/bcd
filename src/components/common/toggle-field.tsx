
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface ToggleFieldProps {
  title: string;
  description?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function ToggleField({
  title,
  description,
  value,
  onChange,
  disabled = false,
  className,
}: ToggleFieldProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-5 rounded-xl border border-gray-200 bg-[#F8F9FC] p-5",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-[#202A44]">
          {title}
        </p>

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
        className="mt-1 shrink-0"
      />
    </div>
  );
}
