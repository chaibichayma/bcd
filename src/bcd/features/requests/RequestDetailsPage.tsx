
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import { WhiteCard } from "@/components/common/white-card";
import { InfoAlert } from "@/components/common/info-alert";
import { AppButton } from "@/components/common/app-button";

import { requestsDetails } from "./data/requests-details.data";
import type { RequestCheck } from "./types/requests-details.types";

import { RequestPageHeader } from "./components/request-page-header";
import { RequestProfileSection } from "./components/request-profile-section";
import { RequestMessageSection } from "./components/request-message-section";
import { RequestChecklist } from "./components/request-checklist";
import { RequestHistorySection } from "./components/request-history";
import { RequestActions } from "./components/request-actions";

// ======================================================
// PAGE DÉTAIL D'UNE DEMANDE
// ======================================================

export default function RequestDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Récupération de la demande
  const request = requestsDetails.find(
    (item) => String(item.id) === String(id)
  );

  // ====================================================
  // ÉTATS LOCAUX
  // ====================================================

  const [internalNote, setInternalNote] = useState("");
  const [checks, setChecks] = useState<RequestCheck[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  // Synchronisation avec la demande sélectionnée
  useEffect(() => {
    setInternalNote(request?.internalNote ?? "");
    setChecks(request?.checks ?? []);
    setIsApproved(false);
  }, [request]);

  // ====================================================
  // POINTS DE CONTRÔLE
  // ====================================================

  const handleToggleCheck = (checkId: number) => {
    setChecks((current) =>
      current.map((check) =>
        check.id === checkId
          ? { ...check, checked: !check.checked }
          : check
      )
    );
  };

  // ====================================================
  // CONTACTER LE DEMANDEUR
  // ====================================================

  const handleContact = () => {
    if (!request || !request.email) return;

    window.location.href = `mailto:${request.email}`;
  };

  // ====================================================
  // ACCORDER LA VÉRIFICATION
  // ====================================================

  const handleApprove = async () => {
    if (!request) return;

    setIsSubmitting(true);

    try {
      const payload = {
        requestId: request.id,
        internalNote,
        checks,
      };

      console.log("Accorder la vérification :", payload);

      // TODO :
      // await requestsService.approve(payload);

      // Afficher l'alerte de succès
      setIsApproved(true);

    } catch (error) {
      console.error("Erreur lors de l'approbation :", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ====================================================
  // REFUSER LA DEMANDE
  // ====================================================

  const handleReject = async () => {
    if (!request) return;

    setIsSubmitting(true);

    try {
      const payload = {
        requestId: request.id,
        internalNote,
        checks,
      };

      console.log("Refuser la demande :", payload);

      // TODO :
      // await requestsService.reject(payload);

    } catch (error) {
      console.error("Erreur lors du refus :", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ====================================================
  // DEMANDE SUIVANTE
  // ====================================================

  const handleNextRequest = () => {
    const currentIndex = requestsDetails.findIndex(
      (item) => String(item.id) === String(id)
    );

    const nextRequest = requestsDetails[currentIndex + 1];

    if (nextRequest) {
      navigate(`/bcd/requests/${nextRequest.id}`);
    } else {
      navigate("/bcd/requests");
    }
  };

  // ====================================================
  // DEMANDE INTROUVABLE
  // ====================================================

if (!request) {
  return (
    <div className="min-h-screen bg-[#F0F3FA] p-6">
      <div className="mx-auto max-w-[1800px]">
        <InfoAlert
          variant="error"
          title="Demande introuvable"
          className="!flex !flex-row !items-center !gap-4 !rounded-xl !px-5 !py-4"
        >
          <div className="flex min-w-0 flex-1 items-center justify-between gap-6">
            <p className="text-base leading-7">
              Cette demande n'existe pas ou ses informations détaillées
              ne sont pas disponibles.
            </p>

            <AppButton
              variant="secondary"
              label="Retour aux demandes"
              onClick={() => navigate("/bcd/requests")}
              className="h-[54px] shrink-0 rounded-lg border border-[#DCE1EA] px-5 text-base"
            />
          </div>
        </InfoAlert>
      </div>
    </div>
  );
}

  // ====================================================
  // AFFICHAGE
  // ====================================================

  return (
    <div className="min-h-screen w-full space-y-6 bg-[#F0F3FA] p-6 pb-32">

      {/* En-tête */}
      <RequestPageHeader request={request} />

      {/* Alerte après approbation */}
      {isApproved && (
        <InfoAlert variant="success" className="!p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-base leading-7">
              <strong className="font-bold">
                Vérification accordée.
              </strong>{" "}
              Le sceau « Vérifié » apparaît sur la fiche de la demande ;
              le demandeur a été prévenu par email.
            </p>

            <AppButton
              variant="secondary"
              label="Demande suivante"
              rightIcon={<ArrowRight size={19} />}
              onClick={() => navigate("/bcd/requests")}
              className="h-[54px] shrink-0 rounded-lg border border-[#C8D8D2] px-5 text-base"
            />
          </div>
        </InfoAlert>
      )}

      {/* Contenu principal */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">

        {/* Colonne gauche */}
        <div className="space-y-6">
          <RequestProfileSection
            fields={request.profileFields}
          />

          <RequestChecklist
            checks={checks}
            onToggle={handleToggleCheck}
          />

          <RequestHistorySection
            history={request.history}
          />
        </div>

        {/* Colonne droite */}
        <div className="space-y-6">
          <RequestMessageSection
            message={request.message}
            email={request.email}
            phone={request.phone}
            internalNote={internalNote}
            onInternalNoteChange={setInternalNote}
            onContact={handleContact}
          />
        </div>
      </div>

      {/* Actions */}
      {!isApproved && (
        <RequestActions
          onContact={handleContact}
          onReject={handleReject}
          onApprove={handleApprove}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}
