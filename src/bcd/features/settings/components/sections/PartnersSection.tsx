
import { useState } from "react";
import {
  Check,
  Award,
  Building2,
  Grip,
  Pencil,
} from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";

import { INITIAL_PARTNERS } from "../../data/settings.data";

import type {
  Partner,
  PartnersSettings,
} from "../../types/settings.types";

import { PartnerEditor } from "./partners/PartnerEditor";

export function PartnersSection() {
  const [partners, setPartners] =
    useState<PartnersSettings>(() => ({
      ...INITIAL_PARTNERS,
      items: [...(INITIAL_PARTNERS.items ?? [])],
    }));

  const [editingPartner, setEditingPartner] =
    useState<Partner | null>(null);

  // Préparer les données de l'historique
  const history: HistoryItem[] = (partners.items ?? []).map(
    (partner) => ({
      id: partner.id,
      title: partner.name,
      description: `${partner.type} · logo PNG ou SVG · lien vers son site`,
      icon: <Building2 size={19} />,
    })
  );

  // Modifier un partenaire ou sponsor
  const handleEdit = (historyItem: HistoryItem) => {
    const selectedPartner = partners.items.find(
      (item) => item.id === historyItem.id
    );

    if (!selectedPartner) return;

    setEditingPartner({ ...selectedPartner });
  };

  // Modifier les champs du formulaire
  const handleChange = (
    field: keyof Partner,
    value: string
  ) => {
    setEditingPartner((previous) =>
      previous
        ? { ...previous, [field]: value }
        : null
    );
  };

  // Valider les modifications
  const handleUpdate = () => {
    if (!editingPartner) return;

    setPartners((previous) => ({
      ...previous,
      items: previous.items.map((item) =>
        item.id === editingPartner.id
          ? { ...editingPartner }
          : item
      ),
    }));

    setEditingPartner(null);
  };

  // Enregistrer les réglages
  const handleSave = () => {
    console.log("Partenaires et sponsors :", partners);

    // À connecter à l'API backend.
  };

  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
      contentClassName="space-y-5 px-5 pb-6 sm:px-7 sm:pb-7"
      footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
      header={
        <SummaryHeader
          title="Partenaires et sponsors"
          description="Le bandeau défilant de l’accueil."
          icon={<Award size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote
            message={`Enregistré le ${partners.savedAt}`}
          />

          <AppButton
            variant="primary"
            label="Enregistrer"
            icon={<Check size={18} />}
            onClick={handleSave}
            className="w-full sm:w-auto"
          />
        </>
      }
    >
      {/* Liste des partenaires et sponsors */}
      <HistorySection
        history={history}
        showHeader={false}
        className="!overflow-visible !border-0 !bg-transparent !p-0 !shadow-none"
        renderItem={(item) => (
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            {/* Icône de déplacement */}
            <div className="shrink-0 text-[#667085]">
              <Grip size={17} />
            </div>

            {/* Icône du partenaire */}
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E9EDF5] text-[#303A75]">
              <Building2 size={19} />
            </div>

            {/* Informations */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-bold text-[#202A44]">
                {item.title}
              </p>

              <p className="truncate text-base text-[#667085]">
                {item.description}
              </p>
            </div>

            {/* Bouton modifier */}
            <button
              type="button"
              onClick={() => handleEdit(item)}
              className="shrink-0 p-2 text-[#202A44] transition hover:text-[#303A75]"
              aria-label={`Modifier ${item.title}`}
            >
              <Pencil size={19} />
            </button>
          </div>
        )}
      />

      {/* Information complémentaire */}
      <InfoNote
        message="Logos neutres en attendant ceux fournis par BCD. Glissez une ligne pour changer l’ordre du bandeau."
        className="mt-4"
      />

      {/* Formulaire de modification */}
      {editingPartner && (
        <PartnerEditor
          partner={editingPartner}
          onChange={handleChange}
          onSave={handleUpdate}
          onCancel={() => setEditingPartner(null)}
        />
      )}
    </DetailsCard>
  );
}
