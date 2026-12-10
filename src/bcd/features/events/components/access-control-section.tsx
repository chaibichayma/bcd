
import { useState } from "react";
import { Ticket } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ToggleField } from "@/components/common/toggle-field";

interface AccessControlSectionProps {
  defaultEnabled?: boolean;
  onChange?: (enabled: boolean) => void;
}

export function AccessControlSection({
  defaultEnabled = true,
  onChange,
}: AccessControlSectionProps) {
  const [enabled, setEnabled] = useState(defaultEnabled);

  const handleChange = (value: boolean) => {
    setEnabled(value);
    onChange?.(value);
  };

  return (
    <WhiteCard className="w-full min-w-0 max-w-full p-4 sm:p-5 md:p-7">
      {/* Titre */}
      <div className="w-full min-w-0">
        <SummaryHeader
          title="Contrôle d’accès"
          icon={<Ticket size={24} />}
          className="mb-5 sm:mb-6"
          titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
        />
      </div>

      {/* Contrôle d'accès */}
      <div className="w-full min-w-0 max-w-full rounded-2xl border border-[#DDE3ED] bg-[#F8F9FC] p-3 sm:p-4 md:p-5">
        <div className="w-full min-w-0">
          <ToggleField
            title="Badges et QR codes"
            description="Un badge nominatif avec QR code est envoyé à chaque participant accepté, à scanner à l’entrée. Désactivé par défaut ; activé pour ce forum."
            value={enabled}
            onChange={handleChange}
          />
        </div>
      </div>
    </WhiteCard>
  );
}
