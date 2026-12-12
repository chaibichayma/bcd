
import { cn } from "@/lib/utils";

export type Language = "fr" | "en";

interface LanguageSwitcherProps {
  value: Language;
  onChange: (language: Language) => void;
  className?: string;
}

export function LanguageSwitcher({
  value,
  onChange,
  className,
}: LanguageSwitcherProps) {
  const languages: { label: string; value: Language }[] = [
    { label: "Français", value: "fr" },
    { label: "English", value: "en" },
  ];

  return (
    <div
      role="group"
      aria-label="Choisir la langue"
      className={cn(
        "flex w-full flex-col items-stretch gap-1 rounded-xl bg-[#E9ECF4] p-1",
        "sm:w-full",
        "lg:inline-flex lg:w-auto lg:flex-row lg:items-center",
        className
      )}
    >
      {languages.map((language) => {
        const isActive = value === language.value;

        return (
          <button
            key={language.value}
            type="button"
            onClick={() => onChange(language.value)}
            aria-pressed={isActive}
            className={cn(
              "w-full rounded-lg px-5 py-3",
              "text-base font-semibold transition-all duration-200",
              "lg:min-w-[122px] lg:text-lg",
              isActive
                ? "bg-white text-[#303A75] shadow-sm"
                : "text-[#596579] hover:text-[#303A75]"
            )}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
