
import { cn } from "@/lib/utils";

interface AutomaticFieldsProps {
  fields: string[];
  onSelect: (field: string) => void;
  title?: string;
  className?: string;
}

export function AutomaticFields({
  fields,
  onSelect,
  title,
  className,
}: AutomaticFieldsProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {title && (
        <p className="text-lg font-semibold text-[#202A44]">
          {title}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {fields.map((field) => (
          <button
            key={field}
            type="button"
            onClick={() => onSelect(field)}
            className={cn(
              "rounded-lg border border-dashed border-[#C8CEDA]",
              "bg-[#F8F9FC] px-3 py-2",
              "text-base font-semibold text-[#303A75]",
              "transition-colors hover:bg-[#EDF1FA]"
            )}
          >
            {field}
          </button>
        ))}
      </div>
    </div>
  );
}
