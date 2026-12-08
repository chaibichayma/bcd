
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  label: string;
  value: number | "";
  onChange: (value: number | "") => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
}
export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = "0",
  helperText,
  disabled = false,
  className,
}: NumberFieldProps) {
  return (
    <div className={cn("w-full space-y-2", className)}>
      <label className="block text-lg font-semibold text-[#202A44]">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(event) => {
          const inputValue = event.target.value;
          onChange(inputValue === "" ? "" : Number(inputValue));
        }}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          "h-14 w-full rounded-lg border border-[#DDE3ED] bg-white px-4",
          "text-base text-[#202A44] outline-none transition",
          "placeholder:text-[#98A2B3]",
          "focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10",
          "disabled:cursor-not-allowed disabled:bg-[#F0F3FA]"
        )}
      />

      {helperText && (
        <p className="text-sm text-[#667085]">
          {helperText}
        </p>
      )}
    </div>
  );
}
