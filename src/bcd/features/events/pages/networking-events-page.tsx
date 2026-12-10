
import { useMemo, useState } from "react";
import { Plus, Handshake, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { EmptyState } from "@/components/common/empty-state";
import { Trash2 } from "lucide-react";
import { EventsFilters } from "../components/events-filters";
import { EventsTable } from "../components/events-table";

import { initialEvents } from "../data/events.data";

import type { NetworkingEvent } from "../types/events.types";
import { ConfirmationDialog } from "../../../../components/common/confirmation-dialog";

export function NetworkingEventsPage() {
  const navigate = useNavigate();

  const [events, setEvents] = useState<NetworkingEvent[]>(initialEvents);

const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
const [selectedEvent, setSelectedEvent] = useState<NetworkingEvent | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [format, setFormat] = useState("all");
  const [year, setYear] = useState("all");

  // FILTRER LES ÉVÉNEMENTS
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "all" || event.status === status;

      const matchesFormat =
        format === "all" || event.format === format;

      const matchesYear =
        year === "all" || event.year.toString() === year;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesFormat &&
        matchesYear
      );
    });
  }, [events, search, status, format, year]);

  // OUVRIR UN ÉVÉNEMENT
  const handleOpenEvent = (event: NetworkingEvent) => {
    navigate(`/bcd/events/networking/${event.id}`);
  };

  // CRÉER UN ÉVÉNEMENT
  const handleCreateEvent = () => {
    navigate("/bcd/events/networking/create");
  };

  // VOIR LES DEMANDES
  const handleViewRequests = () => {
    navigate("/bcd/events/requests");
  };

  const hasEvents = filteredEvents.length > 0;
  const hasAnyEvents = events.length > 0;

  // SUPPRIMER UN ÉVÉNEMENT
const handleDeleteEvent = (event: NetworkingEvent) => {
  setSelectedEvent(event);
  setIsDeleteDialogOpen(true);
};

// MODIFIER UN ÉVÉNEMENT
// MODIFIER UN ÉVÉNEMENT
const handleEditEvent = (event: NetworkingEvent) => {
  navigate(`/bcd/events/networking/${event.id}/edit`, {
    state: { event },
  });
};

const confirmDeleteEvent = () => {
  if (!selectedEvent) return;

  setEvents((previous) =>
    previous.filter((event) => event.id !== selectedEvent.id)
  );

  setIsDeleteDialogOpen(false);
  setSelectedEvent(null);
};

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title="Événements de réseautage"
        description={
          "Un événement naît en brouillon, invisible, le temps d’être configuré. Il n’est visible sur le site\nqu’après publication."
        }
        actions={
          <AppButton
            variant="burgundy"
            label="Créer un événement"
            icon={<Plus size={21} />}
            onClick={handleCreateEvent}
            className="h-[50px] whitespace-nowrap px-7 text-xl"
          />
        }
      />

      {/* RECHERCHE ET FILTRES */}
      <div className="w-full min-w-0">
        <EventsFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          format={format}
          onFormatChange={setFormat}
          year={year}
          onYearChange={setYear}
        />
      </div>

      {/* RÉSULTATS */}
      {hasEvents ? (
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* TABLEAU */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">
            <div className="w-full min-w-0 overflow-x-auto">
              <EventsTable
                events={filteredEvents}
                onOpen={handleOpenEvent}
                onDelete={handleDeleteEvent}
  onEdit={handleEditEvent}
              />
            </div>
          </section>

        </div>
      ) : (
        /* AUCUN RÉSULTAT */
        <div className="w-full min-w-0">
          <EmptyState
            icon={Handshake}
            title={
              hasAnyEvents
                ? "Aucun événement ne correspond à votre recherche"
                : "Aucun événement de réseautage pour l’instant"
            }
            description={
              hasAnyEvents
                ? "Essayez de modifier vos critères de recherche ou vos filtres."
                : "Créez un événement de toutes pièces, ou convertissez une demande d’organisation reçue d’une structure."
            }
            actions={
              <>
                <AppButton
                  variant="burgundy"
                  label="Créer un événement"
                  icon={<Plus size={21} />}
                  onClick={handleCreateEvent}
                  className="h-[62px] rounded-lg px-7 text-lg font-semibold"
                />

                <AppButton
                  variant="outline-blue"
                  label="Voir les demandes"
                  icon={<Volume2 size={20} />}
                  onClick={handleViewRequests}
                  className="h-[62px] rounded-lg px-7 text-lg font-semibold"
                />
              </>
            }
          />
        </div>
      )}

      <ConfirmationDialog
  open={isDeleteDialogOpen}
  onClose={() => {
    setIsDeleteDialogOpen(false);
    setSelectedEvent(null);
  }}
  onConfirm={confirmDeleteEvent}
  title="Supprimer cet événement ?"
  description={
    <>
      Voulez-vous vraiment supprimer l'événement{" "}
      <strong>{selectedEvent?.title}</strong> ?
      Cette action est irréversible.
    </>
  }
  icon={<Trash2 size={25} />}
  confirmLabel="Supprimer l'événement"
  cancelLabel="Annuler"
  variant="danger"
/>

    </div>
  );
}
