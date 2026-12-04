
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchField({
  value,
  onChange,
  placeholder = "Rechercher...",
  className,
}: SearchFieldProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search
        size={21}
        strokeWidth={2}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-[58px] w-full rounded-lg border border-gray-300",
          "bg-white pl-12 pr-4 text-lg font-semibold text-gray-700",
          "placeholder:font-medium placeholder:text-gray-500",
          "outline-none transition-colors",
          "hover:border-gray-400",
          "focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10"
        )}
      />
    </div>
  );
}
