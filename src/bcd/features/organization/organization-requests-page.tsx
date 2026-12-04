
import { useMemo, useState } from "react";
import { Megaphone } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { EmptyState } from "@/components/common/empty-state";

import { initialOrganizationRequests } from "./data/organization-requests.data";

import type {
  OrganizationRequest,
  OrganizationRequestFilter,
  OrganizationRequestStatus,
} from "./types/organization-request.types";

import { OrganizationRequestList } from "./components/organization-request-list";
import { OrganizationRequestDetails } from "./components/organization-request-details";
import { OrganizationRequestContact } from "./components/organization-request-contact";
import { OrganizationRequestFollowUp } from "./components/organization-request-follow-up";

const filterLabels: Record<OrganizationRequestFilter, string> = {
  pending: "À instruire",
  converted: "Converties",
  closed: "Closes",
  all: "Toutes",
};

export function OrganizationRequestsPage() {
  const [requests, setRequests] = useState(initialOrganizationRequests);

  const [activeFilter, setActiveFilter] =
    useState<OrganizationRequestFilter>("pending");

  const [selectedId, setSelectedId] = useState<number | null>(2);

  const [internalNote, setInternalNote] = useState(
    "Appel le 30 oct. : budget de location de salle confirmé, ils souhaitent Sousse plutôt que Tunis."
  );

  // Filtrage des demandes
  const filteredRequests = useMemo(() => {
    if (activeFilter === "all") {
      return requests;
    }

    return requests.filter(
      (request) => request.status === activeFilter
    );
  }, [requests, activeFilter]);

  // Demande sélectionnée
  const selectedRequest =
    filteredRequests.find((request) => request.id === selectedId) ??
    filteredRequests[0] ??
    null;

  // Onglets avec compteurs
  const tabs = useMemo(
    () =>
      (Object.keys(filterLabels) as OrganizationRequestFilter[]).map(
        (filter) => {
          const count =
            filter === "all"
              ? requests.length
              : requests.filter(
                  (request) => request.status === filter
                ).length;

          return {
            label: `${filterLabels[filter]} ${count}`,
            value: filter,
          };
        }
      ),
    [requests]
  );

  // Changer de filtre
  const handleFilterChange = (filter: OrganizationRequestFilter) => {
    setActiveFilter(filter);

    const nextRequests =
      filter === "all"
        ? requests
        : requests.filter((request) => request.status === filter);

    setSelectedId(nextRequests[0]?.id ?? null);
  };

  // Sélectionner une demande
  const handleSelect = (request: OrganizationRequest) => {
    setSelectedId(request.id);
  };

  // Mettre à jour le statut
  const handleUpdateStatus = (
    status: OrganizationRequestStatus
  ) => {
    if (!selectedRequest) return;

    setRequests((current) =>
      current.map((request) =>
        request.id === selectedRequest.id
          ? { ...request, status }
          : request
      )
    );

    if (activeFilter !== "all") {
      setActiveFilter(status);
    }
  };

  // Clôturer une demande
  
const handleClose = (data: {
  reason: string;
  confirmationName: string;
  reasonType?: string;
}) => {
  if (!selectedRequest) return;

  console.log("Demande clôturée :", selectedRequest.id);
  console.log("Catégorie :", data.reasonType);
  console.log("Motif :", data.reason);

  handleUpdateStatus("closed");
};


  // Convertir en événement
  const handleConvert = () => {
    if (!selectedRequest) return;

    const confirmed = window.confirm(
      "Voulez-vous convertir cette demande en événement ?"
    );

    if (!confirmed) return;

    handleUpdateStatus("converted");
  };

  return (
    <div className="min-h-screen bg-[#F0F3FA] p-6">
      <div className="mx-auto max-w-[1800px]">

        {/* En-tête */}
        <PageHeader
          title="Demandes d’organisation"
          description="Les structures qui souhaitent organiser un événement de réseautage. Reprenez contact hors plateforme, puis convertissez la demande en événement ou clôturez-la avec un motif."
        />

        {/* Filtres */}
        <div className="mb-5">
          <FilterTabs<OrganizationRequestFilter>
            tabs={tabs}
            value={activeFilter}
            onChange={handleFilterChange}
            size="large"
          />
        </div>

        {/* Contenu */}
        {filteredRequests.length === 0 ? (
          /* État vide sur toute la largeur */
          <EmptyState
            icon={Megaphone}
            title={
              activeFilter === "pending"
                ? "Aucune demande à instruire"
                : activeFilter === "converted"
                  ? "Aucune demande convertie"
                  : activeFilter === "closed"
                    ? "Aucune demande clôturée"
                    : "Aucune demande disponible"
            }
            description="Les demandes déposées par les structures depuis la page Événements de réseautage apparaîtront ici, avec une notification."
          />
        ) : (
          /* Liste et détails */
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[0.85fr_1.2fr]">

            {/* Liste des demandes */}
            <OrganizationRequestList
              requests={filteredRequests}
              selectedId={selectedRequest?.id ?? null}
              onSelect={handleSelect}
            />

            {/* Détails de la demande sélectionnée */}
            {selectedRequest && (
              <div className="flex flex-col gap-5">

                <OrganizationRequestDetails
                  request={selectedRequest}
                  onClose={handleClose}
                  onConvert={handleConvert}
                />

                <OrganizationRequestContact
                  email={selectedRequest.email}
                  phone={selectedRequest.phone}
                />

                <OrganizationRequestFollowUp
                  internalNote={internalNote}
                  onInternalNoteChange={setInternalNote}
                />

              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}
