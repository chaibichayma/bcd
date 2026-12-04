
import { Building2 } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { ProfileField } from "@/components/common/profile-field";

import type { RequestProfileField } from "../types/requests-details.types";

interface RequestProfileSectionProps {
  fields: RequestProfileField[];
}

export function RequestProfileSection({
  fields,
}: RequestProfileSectionProps) {
  return (
    <DetailsCard
      title="Fiche déclarée"
      icon={<Building2 size={23} />}
      contentClassName="!pb-0"
    >
      {fields.map((field) => (
        <ProfileField
          key={field.label}
          label={field.label}
          value={field.value}
          visibility={field.visibility}
        />
      ))}
    </DetailsCard>
  );
}
