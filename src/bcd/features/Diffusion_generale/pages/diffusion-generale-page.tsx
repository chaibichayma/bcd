
import { SummaryHeader } from "@/components/common/summary-header";

import { DiffusionGeneraleForm } from "../components/diffusion-generale-form";
import { EmailPreviewSection } from "../components/email-preview-section";
import { SendHistorySection } from "../components/send-history-section";

import { emailPreviewData } from "../data/email-preview.data";
import { sendHistoryData } from "../data/send-history.data";

import type { DiffusionGeneraleFormData } from "../types/diffusion-generale.types";

export function DiffusionGeneralePage() {
  const handleSendTest = (data: DiffusionGeneraleFormData) => {
    console.log("Envoi du test :", data);
  };

  const handleSchedule = (data: DiffusionGeneraleFormData) => {
    console.log("Programmation :", data);
  };

  const handleSend = (data: DiffusionGeneraleFormData) => {
    console.log("Envoi du message :", data);
  };

  return (
    <div className="space-y-7">
      {/* En-tête de la page */}
      <SummaryHeader
        title="Diffusion générale"
        description="Pour toute la plateforme, hors de tout événement. Pour écrire aux participants d’un événement, passez par l’onglet Messages de cet événement."
        titleClassName="text-3xl font-bold text-[#202A44]"
        descriptionClassName="max-w-[850px] text-lg leading-relaxed text-[#667085]"
      />

      {/* Contenu principal */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
        {/* Colonne gauche */}
        <section className="min-w-0">
          <DiffusionGeneraleForm
            onSendTest={handleSendTest}
            onSchedule={handleSchedule}
            onSend={handleSend}
          />
        </section>

        {/* Colonne droite */}
        <aside className="flex min-w-0 flex-col gap-6">
          <EmailPreviewSection data={emailPreviewData} />

          <SendHistorySection history={sendHistoryData} />
        </aside>
      </div>
    </div>
  );
}
