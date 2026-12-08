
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
        "inline-flex items-center rounded-xl bg-[#E9ECF4] p-1",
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
              "min-w-[122px] rounded-lg px-5 py-3",
              "text-lg font-semibold transition-all duration-200",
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
