
import type { Account } from "../../types/accounts.types";

import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";

interface AccountFormProps {
  values: Account;
  onChange: (field: keyof Account, value: string) => void;
}

export function AccountForm({
  values,
  onChange,
}: AccountFormProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <InputField
        label="Nom complet"
        name="name"
        value={values.name}
        onChange={(e) => onChange("name", e.target.value)}
        placeholder="Nom et prénom"
      />

      <InputField
        label="Adresse email"
        name="email"
        type="email"
        value={values.email}
        onChange={(e) => onChange("email", e.target.value)}
        placeholder="prenom.nom@exemple.tn"
      />

      <SelectField
        label="Type de compte"
        value={values.type}
        onChange={(value) => onChange("type", value)}
        options={[
          { label: "Membre", value: "Membre" },
          { label: "Expert", value: "Expert" },
          { label: "Experte", value: "Experte" },
        ]}
      />

      <InputField
        label="Pays"
        name="country"
        value={values.country}
        onChange={(e) => onChange("country", e.target.value)}
        placeholder="Pays"
      />

      <div className="md:col-span-2">
        <InputField
          label="Affiliation"
          name="affiliation"
          value={values.affiliation}
          onChange={(e) => onChange("affiliation", e.target.value)}
          placeholder="Nom de la structure ou Aucune"
        />
      </div>
    </div>
  );
}
