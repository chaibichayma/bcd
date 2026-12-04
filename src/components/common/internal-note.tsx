
import { useId } from "react";
import { cn } from "@/lib/utils";

interface InternalNoteProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  className?: string;
}

export function InternalNote({
  label = "Note interne de vérification",
  value,
  onChange,
  placeholder = "Saisir une note...",
  disabled = false,
  rows = 4,
  className,
}: InternalNoteProps) {
  const id = useId();

  return (
    <div className={cn("w-full space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-base font-semibold text-[#202A44]"
      >
        {label}
      </label>

      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={cn(
          "w-full resize-y rounded-lg border border-[#D0D5DD]",
          "bg-white px-4 py-4 text-lg leading-7 text-[#202A44]",
          "placeholder:text-[#98A2B3]",
          "outline-none transition-colors",
          "focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10",
          "disabled:cursor-not-allowed disabled:bg-gray-50"
        )}
      />
    </div>
  );
}
