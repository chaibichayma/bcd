
import { useMemo, useState } from "react";
import { Plus, Handshake, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { EmptyState } from "@/components/common/empty-state";

import { EventsFilters } from "../components/events-filters";
import { EventsTable } from "../components/events-table";

import { initialEvents } from "../data/events.data";

import type { NetworkingEvent } from "../types/events.types";

export function NetworkingEventsPage() {
  const navigate = useNavigate();

  const [events] = useState<NetworkingEvent[]>(initialEvents);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [format, setFormat] = useState("all");
  const [year, setYear] = useState("all");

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

  const handleOpenEvent = (event: NetworkingEvent) => {
    navigate(`/bcd/events/networking/${event.id}`);
  };

  const handleCreateEvent = () => {
    navigate("/bcd/events/networking/create");
  };

  const handleViewRequests = () => {
    navigate("/bcd/events/requests");
  };

  const hasEvents = filteredEvents.length > 0;
  const hasAnyEvents = events.length > 0;

  return (
    <div className="min-h-screen bg-[#F0F3FA] p-6">
      <div className="mx-auto max-w-[1800px]">

        <PageHeader
          title="Événements de réseautage"
          description={
            "Un événement naît en brouillon, invisible, le temps d’être configuré. Il n’est visible sur le site\nqu’après publication."
          }
          className="mb-6"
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

        <div className="mt-4">
          {hasEvents ? (
            <EventsTable
              events={filteredEvents}
              onOpen={handleOpenEvent}
            />
          ) : (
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
          )}
        </div>

      </div>
    </div>
  );
}

