
import { Lock, Mail, MessageSquare } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoAlert } from "@/components/common/info-alert";
import { InternalNote } from "@/components/common/internal-note";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";

interface RequestMessageSectionProps {
  message: string;
  email: string;
  phone: string;
  internalNote: string;
  onInternalNoteChange: (value: string) => void;
  onContact: () => void;
}

export function RequestMessageSection({
  message,
  email,
  phone,
  internalNote,
  onInternalNoteChange,
  onContact,
}: RequestMessageSectionProps) {
  return (
    <WhiteCard>
      <SummaryHeader
  title="Message du demandeur"
  icon={<MessageSquare size={23} />}
  className="mb-7"
  titleClassName="text-2xl font-bold text-[#202A44]"
/>

      <InfoAlert
  variant="info"
  icon={null}
  className="!block rounded-xl !bg-[#F0F3FA] px-5 py-4 !text-[#596579]"
>
  <p className="text-lg italic leading-[1.7]">
    « Delta Foods SARL, immatriculée à Tunis depuis 2019. Je peux
    vous transmettre l'extrait du registre et l'attestation fiscale.
    Joignable au +216 74 22 18 40, du lundi au vendredi. »
  </p>
</InfoAlert>

      {/* Pièces justificatives */}
      <div className="mb-6 flex items-start gap-4 text-[#475467]">
        <Lock size={21} className="mt-1 shrink-0 text-[#303A75]" />

        <p className="text-lg leading-8">
          <strong className="font-bold">
            Aucune pièce n’est déposée sur la plateforme.
          </strong>{" "}
          Contactez le demandeur par email ou par téléphone pour les
          justificatifs, puis consignez ici ce que vous avez vérifié.
        </p>
      </div>


      {/* Note interne */}
<InternalNote
  value={internalNote}
  onChange={onInternalNoteChange}
  rows={4}
  placeholder="Saisissez votre note de vérification..."
/>

      <InfoNote
  message="Visible des administrateurs BCD seulement."
  className="mt-2 text-base text-[#667085]"
/>

      {/* Coordonnées */}
      <div className="mt-7 border-t border-[#DCE1EA] pt-5">
        <InfoNote
  message={`Coordonnées du demandeur : ${email} · ${phone}`}
  className="mb-4 text-base leading-7 text-[#667085]"
/>

        <AppButton
  type="button"
  variant="tertiary"
  onClick={onContact}
  icon={<Mail size={20} />}
  label="Écrire au demandeur"
/>
      </div>
    </WhiteCard>
  );
}
