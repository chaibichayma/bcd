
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
    <WhiteCard className="w-full min-w-0">
      <SummaryHeader
        title="Message du demandeur"
        icon={<MessageSquare size={23} />}
        className="mb-5 min-w-0 sm:mb-7"
        titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
      />

      <InfoAlert
        variant="info"
        icon={null}
        className="!block max-w-full rounded-xl !bg-[#F0F3FA] px-3 py-3 !text-[#596579] sm:px-5 sm:py-4"
      >
        <p className="break-words text-base italic leading-relaxed sm:text-lg sm:leading-[1.7]">
          « {message} »
        </p>
      </InfoAlert>

      {/* PIÈCES JUSTIFICATIVES */}
      <div className="my-5 flex min-w-0 items-start gap-3 text-[#475467] sm:gap-4">
        <Lock size={21} className="mt-1 shrink-0 text-[#303A75]" />

        <p className="min-w-0 break-words text-base leading-7 sm:text-lg sm:leading-8">
          <strong className="font-bold">
            Aucune pièce n’est déposée sur la plateforme.
          </strong>{" "}
          Contactez le demandeur par email ou par téléphone pour les
          justificatifs, puis consignez ici ce que vous avez vérifié.
        </p>
      </div>

      {/* NOTE INTERNE */}
      <div className="w-full min-w-0">
        <InternalNote
          value={internalNote}
          onChange={onInternalNoteChange}
          rows={4}
          placeholder="Saisissez votre note de vérification..."
        />
      </div>

      <InfoNote
        message="Visible des administrateurs BCD seulement."
        className="mt-2 text-sm text-[#667085] sm:text-base"
      />

      {/* COORDONNÉES */}
      <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-3 border-t border-[#DCE1EA] pt-5 sm:mt-7 sm:gap-4">
        <InfoNote
          message={`Coordonnées du demandeur : ${email} · ${phone}`}
          className="min-w-0 break-words text-sm leading-6 text-[#667085] sm:text-base sm:leading-7"
        />

        <div>
          <AppButton
            type="button"
            variant="tertiary"
            onClick={onContact}
            icon={<Mail size={20} />}
            label="Écrire au demandeur"
            className="max-w-full"
          />
        </div>
      </div>
    </WhiteCard>
  );
}
