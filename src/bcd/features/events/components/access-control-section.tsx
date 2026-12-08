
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
    <WhiteCard className="p-7">
      <SummaryHeader
        title="Contrôle d’accès"
        icon={<Ticket size={24} />}
        className="mb-6"
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <div className="rounded-2xl border border-[#DDE3ED] bg-[#F8F9FC] p-5">
        <ToggleField
          title="Badges et QR codes"
          description="Un badge nominatif avec QR code est envoyé à chaque participant accepté, à scanner à l’entrée. Désactivé par défaut ; activé pour ce forum."
          value={enabled}
          onChange={handleChange}
        />
      </div>
    </WhiteCard>
  );
}
