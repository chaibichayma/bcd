
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MultiSelectOption {
  label: string;
  value: string;
}

interface MultiSelectFieldProps {
  label?: string;
  value: string[];
  options: MultiSelectOption[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function MultiSelectField({
  label,
  value,
  options,
  onChange,
  placeholder = "Sélectionner",
  className,
  disabled = false,
}: MultiSelectFieldProps) {
  const handleToggle = (optionValue: string) => {
    if (disabled) return;

    const updatedValue = value.includes(optionValue)
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue];

    onChange(updatedValue);
  };

  const handleRemove = (optionValue: string) => {
    if (disabled) return;

    onChange(value.filter((item) => item !== optionValue));
  };

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {label && (
        <label className="text-lg font-semibold text-[#202A44]">
          {label}
        </label>
      )}

      <details className="group relative w-full">
        <summary
          className={cn(
            "flex min-h-[58px] w-full cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3",
            "transition-colors hover:border-gray-400",
            "focus-within:border-[#303A75]",
            "disabled:cursor-not-allowed disabled:bg-gray-100",
            disabled && "pointer-events-none opacity-60"
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {value.length > 0 ? (
              value.map((item) => {
                const option = options.find(
                  (option) => option.value === item
                );

                if (!option) return null;

                return (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-md bg-[#E9ECF4] px-2.5 py-1.5 text-sm font-semibold text-[#303A75]"
                  >
                    {option.label}

                    <span
                      role="button"
                      tabIndex={disabled ? -1 : 0}
                      aria-label={`Retirer ${option.label}`}
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        handleRemove(item);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          event.stopPropagation();
                          handleRemove(item);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <X size={14} />
                    </span>
                  </span>
                );
              })
            ) : (
              <span className="text-base text-gray-400">
                {placeholder}
              </span>
            )}
          </div>

          <ChevronDown
            size={21}
            strokeWidth={2.5}
            className="shrink-0 text-gray-500 transition-transform group-open:rotate-180"
          />
        </summary>

        <div className="absolute left-0 top-full z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
          {options.map((option) => {
            const isSelected = value.includes(option.value);

            return (
              <button
                key={option.value}
                type="button"
                disabled={disabled}
                onClick={() => handleToggle(option.value)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition",
                  isSelected
                    ? "bg-[#E9ECF4] font-semibold text-[#303A75]"
                    : "text-gray-700 hover:bg-gray-50"
                )}
              >
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded border",
                    isSelected
                      ? "border-[#303A75] bg-[#303A75] text-white"
                      : "border-gray-300 bg-white"
                  )}
                >
                  {isSelected && (
                    <svg
                      viewBox="0 0 16 16"
                      className="size-3"
                      fill="none"
                    >
                      <path
                        d="m3 8 3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>

                {option.label}
              </button>
            );
          })}

          {options.length === 0 && (
            <p className="px-3 py-4 text-center text-sm text-gray-500">
              Aucune option disponible.
            </p>
          )}
        </div>
      </details>
    </div>
  );
}
