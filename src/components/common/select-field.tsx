
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectFieldProps {
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = "Sélectionner",
  className,
  disabled = false,
}: SelectFieldProps) {
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {label && (
        <label className="text-lg font-semibold text-[#202A44]">
          {label}
        </label>
      )}

      <div className="relative w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={cn(
            "h-[58px] w-full appearance-none rounded-lg border border-gray-300",
            "bg-white px-4 pr-11 text-lg font-semibold text-gray-700",
            "outline-none transition-colors",
            "hover:border-gray-400",
            "focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10",
            "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
          )}
        >
          {!value && (
  <option value="" disabled>
    {placeholder}
  </option>
)}

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={21}
          strokeWidth={2.5}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
}
