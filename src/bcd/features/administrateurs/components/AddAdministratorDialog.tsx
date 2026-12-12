
import { useState } from "react";
import { KeyRound, Send } from "lucide-react";

import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { InputField } from "@/components/common/input-field";
import { AppCheckbox } from "@/components/common/app-checkbox";

interface AddAdministratorDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (email: string, domains: string[]) => void;
}

const ADMIN_DOMAINS = [
  {
    id: "accounts",
    label: "Comptes et vérification",
    description:
      "Comptes, vérification, affiliations, structures à surveiller, doublons, import et export",
  },
  {
    id: "events",
    label: "Événements",
    description:
      "Demandes d’organisation, configuration, inscriptions, arbitrage, cockpit, messages groupés",
  },
  {
    id: "content",
    label: "Contenus",
    description:
      "Contenus des membres, actualités, ressources, carrousel, pages fixes, médias",
  },
];

export function AddAdministratorDialog({
  open,
  onClose,
  onSubmit,
}: AddAdministratorDialogProps) {
  const [email, setEmail] = useState("");
  const [domains, setDomains] = useState<string[]>([]);
  const [error, setError] = useState("");

  const handleDomainChange = (id: string) => {
    setDomains((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleClose = () => {
    setEmail("");
    setDomains([]);
    setError("");
    onClose();
  };

  const handleSubmit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse email valide.");
      return;
    }

    if (domains.length === 0) {
      setError("Veuillez sélectionner au moins un domaine.");
      return;
    }

    onSubmit(email.trim(), domains);
    handleClose();
  };

  return (
    <ConfirmationDialog
      open={open}
      onClose={handleClose}
      onConfirm={handleSubmit}
      title="Ajouter un administrateur"
      icon={<KeyRound size={25} />}
      confirmLabel="Envoyer l’invitation"
      cancelLabel="Annuler"
      variant="primary"
      requireName={false}
      requireReason={false}
    >
      <div className="space-y-5">
        <div>
          <InputField
            label="Email de la personne"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="prenom.nom@bcd.exemple"
          />

          <p className="mt-3 text-base leading-7 text-[#596579]">
            Elle reçoit une invitation et choisit son mot de passe.
            Double authentification obligatoire.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-[#202A44]">
            Domaines attribués
          </h3>

          {ADMIN_DOMAINS.map((domain) => (
            <AppCheckbox
              key={domain.id}
              checked={domains.includes(domain.id)}
              onChange={() => handleDomainChange(domain.id)}
              label={domain.label}
              description={domain.description}
              className="rounded-xl p-4"
            />
          ))}
        </div>

        {error && (
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}
      </div>
    </ConfirmationDialog>
  );
}
