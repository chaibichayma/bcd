
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  label: string;
  value: number | "";
  onChange: (value: number | "") => void;
  helperText?: string;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function NumberField({
  label,
  value,
  onChange,
  helperText,
  min = 0,
  max,
  step = 1,
  placeholder,
  disabled = false,
  className,
}: NumberFieldProps) {
  return (
    <div className={cn("w-full space-y-1", className)}>
      <label className="block text-base font-semibold text-[#202A44]">
        {label}
      </label>

      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => {
          const newValue = e.target.value;
          onChange(newValue === "" ? "" : Number(newValue));
        }}
        className={cn(
          "h-[52px] w-full rounded-lg border border-[#D0D5DD]",
          "bg-white px-4 text-base text-[#202A44]",
          "outline-none transition",
          "focus:border-[#4779A8] focus:ring-2 focus:ring-[#4779A8]/20",
          "disabled:cursor-not-allowed disabled:bg-[#F2F4F7]"
        )}
      />

      {helperText && (
        <p className="text-sm leading-5 text-[#667085]">
          {helperText}
        </p>
      )}
    </div>
  );
}
