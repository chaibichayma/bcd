import { cn } from "@/lib/utils";

interface AppCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  description?: string;
  className?: string;
}

export function AppCheckbox({
  checked,
  onChange,
  label,
  description,
  className,
}: AppCheckboxProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition-colors",
        checked
          ? "border-[#303A75] bg-[#F7F8FC]"
          : "border-[#DCE1EA] bg-white hover:border-[#AAB3C5]",
        className
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-1 size-6 shrink-0 cursor-pointer accent-[#303A75]"
      />

      <span className="min-w-0">
        <span className="block text-lg font-bold leading-7 text-[#202A44]">
          {label}
        </span>

        {description && (
          <span className="mt-1 block text-base leading-6 text-[#667085]">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}