import { useState } from "react";

import { INITIAL_IDENTITY } from "../../data/settings.data";
import type { PlatformIdentity } from "../../types/settings.types";

import { IdentityForm } from "./identity/IdentityForm";

export function IdentitySection() {
  const [identity, setIdentity] =
    useState<PlatformIdentity>(INITIAL_IDENTITY);

  const handleChange = (
    field: keyof PlatformIdentity,
    value: string
  ) => {
    setIdentity((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Identité à enregistrer :", identity);

    // À connecter à l'API backend.
  };

  return (
    <div className="w-full min-w-0">
      <IdentityForm
        values={identity}
        onChange={handleChange}
        onSave={handleSave}
      />
    </div>
  );
}