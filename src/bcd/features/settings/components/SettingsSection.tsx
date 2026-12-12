import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { AppButton } from "@/components/common/AppButton";

interface SettingsSectionProps {
  id: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
  savedAt?: string;
  onSave: () => void;
}

export function SettingsSection({
  id,
  title,
  icon,
  children,
  savedAt,
  onSave,
}: SettingsSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white"
    >
      <div className="space-y-6 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="text-[#29356F]">{icon}</span>
          <h2 className="text-xl font-bold text-[#202B45]">
            {title}
          </h2>
        </div>

        {children}
      </div>

      <div className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="text-sm text-gray-500">
          {savedAt ? `Enregistré le ${savedAt}` : "Non enregistré"}
        </span>

        <AppButton
          label="Enregistrer"
          icon={<Check size={18} />}
          onClick={onSave}
          className="w-full sm:w-auto"
        />
      </div>
    </section>
  );
}