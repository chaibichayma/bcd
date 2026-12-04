
import { UserRound } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { StatusBadge } from "@/components/common/status-badge";
import { ProfileField } from "@/components/common/profile-field";

import type { Account } from "../../types/accounts.types";

interface AccountProfileCardProps {
  account: Account;
}

export function AccountProfileCard({
  account,
}: AccountProfileCardProps) {
  const emailStatus =
    account.status === "email_unconfirmed"
      ? "email_unconfirmed"
      : "confirmed";

  return (
    <DetailsCard
      title="Profil complet"
      description="Champs privés compris. La colonne de droite rappelle qui les voit sur le site."
      icon={<UserRound size={25} />}
    >
      {/* 1. Nom */}
      <ProfileField
        label="Nom"
        value={account.name}
        visibility="public"
      />

      {/* 2. Fonction */}
      <ProfileField
        label="Fonction"
        value={account.function || "Non renseignée"}
        visibility="public"
      />

      {/* 3. Pays */}
      <ProfileField
        label="Pays"
        value={account.country}
        visibility="public"
      />

      {/* 4. Email */}
      <ProfileField
        label="Email"
        value={account.email}
        visibility="private"
      >
        <StatusBadge status={emailStatus} />
      </ProfileField>

      {/* 5. Téléphone */}
      <ProfileField
        label="Téléphone"
        value={account.phone || "Non renseigné"}
        visibility="private"
      />

      {/* 6. Civilité */}
      <ProfileField
        label="Civilité"
        value={account.civility || "Non renseignée"}
        visibility="private"
      />

      {/* 7. Tranche d'âge */}
      <ProfileField
        label="Tranche d'âge"
        value={account.ageRange || "Non renseignée"}
        visibility="private"
      />

      {/* 8. Langues */}
      <ProfileField
        label="Langues"
        value={
          account.languages?.length
            ? account.languages.join(", ")
            : "Non renseignées"
        }
        visibility="members"
      />

      {/* 9. Ce qu'il cherche */}
      <ProfileField
        label="Ce qu'il cherche"
        value={account.seeking || "Non renseigné"}
        visibility="members"
      />

      {/* 10. Navigation discrète */}
      <ProfileField
        label="Navigation discrète"
        value={
          account.discreetNavigation
            ? "Activée"
            : "Désactivée"
        }
        visibility="private"
      />
    </DetailsCard>
  );
}
