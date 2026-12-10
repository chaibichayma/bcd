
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
      className: "whitespace-normal",
      render: (session: EventSession) => (
        <div className="min-w-0 space-y-1">
          <p className="break-words font-semibold text-[#596579]">
            {session.day}
          </p>
          <p className="break-words font-normal text-[#667085]">
            {session.hours}
          </p>
        </div>
      ),
    },
    {
      key: "format",
      header: "Format",
      className: "whitespace-normal",
    },
    {
      key: "duration",
      header: "Rendez-vous + pause",
      className: "whitespace-normal",
    },
    {
      key: "roomsTables",
      header: "Salles × tables",
      className: "whitespace-pre-line",
      render: (session: EventSession) => (
        <span className="whitespace-pre-line break-words leading-6">
          {session.roomsTables}
        </span>
      ),
    },
    {
      key: "rooms",
      header: "Rooms",
      className: "whitespace-normal",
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
      className: "whitespace-normal",
    },
    {
      key: "appointments",
      header: "Rendez-vous possibles",
      align: "right",
      className: "whitespace-normal",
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
      className: "whitespace-nowrap",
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
    <div className="w-full min-w-0 max-w-full space-y-5">

      {/* Alerte rooms insuffisantes */}
      <div className="w-full min-w-0">
        <InfoAlert
          type="warning"
          icon={<AlertTriangle size={21} />}
          className="items-start"
          description={
            <div className="flex w-full min-w-0 flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <p className="min-w-0 flex-1 break-words leading-7">
                <strong>{sessionsWarning.title}</strong>{" "}
                {sessionsWarning.description}
              </p>

              <AppButton
                variant="tertiary"
                label="Corriger"
                icon={<AlertTriangle size={18} />}
                onClick={onCorrectRooms}
                className="max-w-full shrink-0 text-[#765719]"
              />
            </div>
          }
        />
      </div>

      {/* Sessions - cartes sur mobile et tablette */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 lg:hidden sm:grid-cols-2">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="w-full min-w-0 rounded-xl border border-[#DDE3ED] bg-white p-4"
          >
            <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="break-words font-semibold text-[#202A44]">
                  {session.day}
                </p>
                <p className="break-words text-sm text-[#667085]">
                  {session.hours}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEditSession?.(session)}
                aria-label={`Modifier la session du ${session.day}`}
                className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#667085] transition hover:bg-[#F0F3FA]"
              >
                <List size={20} />
              </button>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-4 border-t border-[#E1E5EB] pt-3">
              <div className="min-w-0">
                <p className="text-xs text-[#667085]">Format</p>
                <p className="break-words text-sm font-medium text-[#596579]">
                  {session.format}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667085]">
                  Rendez-vous + pause
                </p>
                <p className="break-words text-sm font-medium text-[#596579]">
                  {session.duration}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667085]">Salles × tables</p>
                <p className="whitespace-pre-line break-words text-sm font-medium leading-6 text-[#596579]">
                  {session.roomsTables}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667085]">Rooms</p>
                <div className="mt-1">
                  {session.hasRoomWarning ? (
                    <StatusBadge
                      status="warning"
                      label={`${session.rooms} rooms`}
                      className="bg-[#FFF5E5] text-[#946200]"
                    />
                  ) : (
                    <span className="text-sm font-medium text-[#596579]">
                      {session.rooms ?? "—"}
                    </span>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667085]">Créneaux</p>
                <p className="text-sm font-medium text-[#596579]">
                  {session.slots}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667085]">
                  Rendez-vous possibles
                </p>
                <p className="break-words text-sm font-bold text-[#596579]">
                  {session.appointments}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sessions - tableau sur desktop */}
      <div className="hidden w-full min-w-0 overflow-hidden rounded-xl border border-[#DDE3ED] bg-white lg:block lg:rounded-2xl">
        <div className="w-full min-w-0">
          <DataTable
            columns={columns}
            data={sessions}
            getRowKey={(session: EventSession) => session.id}
          />
        </div>
      </div>

      {/* Pied de section */}
      <div className="flex w-full min-w-0 flex-col items-start justify-between gap-3 rounded-xl border border-[#DDE3ED] bg-white px-3 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:px-5">
        <div className="w-full min-w-0 sm:flex-1">
          <InfoNote
            message={`Total de l'événement : ${sessionsSummary.totalAppointments} rendez-vous possibles · ${sessionsSummary.slotsPerParticipant} créneaux par participant`}
            variant="default"
          />
        </div>

        <div className="w-full min-w-0 sm:w-auto">
          <AppButton
            variant="outline-blue"
            label="Ajouter une session"
            icon={<Plus size={20} />}
            onClick={onAddSession}
          />
        </div>
      </div>
    </div>
  );
}
