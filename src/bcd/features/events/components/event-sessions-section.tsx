
import { useState } from "react";
import { List, Plus, AlertTriangle } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";
import { InfoAlert } from "@/components/common/info-alert";
import { StatusBadge } from "@/components/common/status-badge";

import {
  initialSessions,
  sessionsSummary,
  sessionsWarning,
  type EventSession,
} from "../data/event-sessions.data";
import { EventSessionEditor } from "./event-session-editor";
import { EventDaysSummary } from "./event-days-summary";

interface EventSessionsSectionProps {
  onAddSession?: () => void;
  onEditSession?: (session: EventSession) => void;
  onCorrectRooms?: () => void;
}

export function EventSessionsSection({
  onAddSession,
  onEditSession,
  onCorrectRooms,
}: EventSessionsSectionProps) {
  const [sessions] = useState<EventSession[]>(initialSessions);

  const columns: DataTableColumn<EventSession>[] = [
    {
      key: "day",
      header: "Session",
      className: "min-w-[170px]",
      render: (session: EventSession) => (
        <div className="space-y-1">
          <p className="font-semibold text-[#596579]">
            {session.day}
          </p>
          <p className="font-normal text-[#667085]">
            {session.hours}
          </p>
        </div>
      ),
    },
    {
      key: "format",
      header: "Format",
      className: "min-w-[100px]",
    },
    {
      key: "duration",
      header: "Rendez-vous + pause",
      className: "min-w-[190px]",
    },
    {
      key: "roomsTables",
      header: "Salles × tables",
      className: "min-w-[170px] whitespace-pre-line",
      render: (session: EventSession) => (
        <span className="whitespace-pre-line leading-7">
          {session.roomsTables}
        </span>
      ),
    },
    {
      key: "rooms",
      header: "Rooms",
      className: "min-w-[120px]",
      render: (session: EventSession) =>
        session.hasRoomWarning ? (
          <StatusBadge
            status="warning"
            label={`${session.rooms} rooms`}
            className="bg-[#FFF5E5] text-[#946200]"
          />
        ) : (
          session.rooms ?? "—"
        ),
    },
    {
      key: "slots",
      header: "Créneaux",
      align: "center",
      className: "min-w-[110px]",
    },
    {
      key: "appointments",
      header: "Rendez-vous possibles",
      align: "right",
      className: "min-w-[190px]",
      render: (session: EventSession) => (
        <span className="font-bold text-[#596579]">
          {session.appointments}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "center",
      className: "w-[55px]",
      render: (session: EventSession) => (
        <button
          type="button"
          onClick={() => onEditSession?.(session)}
          aria-label={`Modifier la session du ${session.day}`}
          className="rounded-lg p-2 text-[#667085] transition hover:bg-[#F0F3FA]"
        >
          <List size={20} />
        </button>
      ),
    },
  ];

  return (
    <div className="w-full space-y-5">

      {/* Alerte rooms insuffisantes */}
      <InfoAlert
        type="warning"
        icon={<AlertTriangle size={21} />}
        className="items-start"
        description={
          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <p className="flex-1 leading-7">
              <strong>{sessionsWarning.title}</strong>{" "}
              {sessionsWarning.description}
            </p>

            <AppButton
              variant="tertiary"
              label="Corriger"
              icon={<AlertTriangle size={18} />}
              onClick={onCorrectRooms}
              className="shrink-0 text-[#765719]"
            />
          </div>
        }
      />

      {/* Tableau des sessions */}
      <div className="overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white">
        <DataTable
          columns={columns}
          data={sessions}
          getRowKey={(session: EventSession) => session.id}
        />

        {/* Pied du tableau */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E1E5EB] px-5 py-4">
          <InfoNote
            message={`Total de l'événement : ${sessionsSummary.totalAppointments} rendez-vous possibles · ${sessionsSummary.slotsPerParticipant} créneaux par participant`}
            variant="default"
          />

          <AppButton
            variant="outline-blue"
            label="Ajouter une session"
            icon={<Plus size={20} />}
            onClick={onAddSession}
          />
        </div>
      </div>
      {/* Récapitulatif par jour */}

    </div>
  );
}
