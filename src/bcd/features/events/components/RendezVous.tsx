
import { useMemo, useState } from "react";
import type { MouseEvent } from "react";

import {
  List,
  ArrowRight,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import { StatsOverview } from "@/components/common/stats-overview";
import { FilterTabs } from "@/components/common/filter-tabs";
import { InfoNote } from "@/components/common/info-note";
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { Pagination } from "@/components/common/pagination";

import { defaultAppointments } from "../data/appointments.data";

import type {
  AppointmentData,
  AppointmentStatus,
  AppointmentTab,
} from "../types/events.types";

interface RendezVousProps {
  appointments?: AppointmentData[];
  onManageAppointment?: (appointment: AppointmentData) => void;
  className?: string;
}

type AppointmentBadgeConfig = {
  status: "confirmed" | "pending" | "withdrawn" | "neutral";
  label: string;
};

const statusConfig: Record<AppointmentStatus, AppointmentBadgeConfig> = {
  confirmed: {
    status: "confirmed",
    label: "Confirmé",
  },
  pending: {
    status: "pending",
    label: "En attente",
  },
  cancelled: {
    status: "withdrawn",
    label: "Annulé",
  },
  expired: {
    status: "neutral",
    label: "Expiré",
  },
};

export function RendezVous({
  className,
  appointments = defaultAppointments,
  onManageAppointment,
}: RendezVousProps) {
  const [activeTab, setActiveTab] = useState<AppointmentTab>("all");

  const [searchValue, setSearchValue] = useState("");
  const [sessionFilter, setSessionFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [presenceFilter, setPresenceFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  // Statistiques
  const stats = [
    {
      title: "Confirmés",
      value: 486,
      trend: {
        value: "+38 depuis hier",
        type: "positive" as const,
      },
    },
    {
      title: "En attente",
      value: 97,
      trend: {
        value: "dont 31 relancés",
        type: "neutral" as const,
      },
    },
    {
      title: "Annulés",
      value: 29,
      trend: {
        value: "+4 depuis hier",
        type: "neutral" as const,
      },
    },
    {
      title: "Expirés",
      value: 0,
      trend: {
        value: "premiers le 14 à 3 h 00",
        type: "neutral" as const,
      },
    },
  ];

  // Onglets
  const tabs = [
    {
      label: "Tous les rendez-vous  612",
      value: "all" as const,
    },
    {
      label: "Sans rendez-vous  23",
      value: "without" as const,
    },
  ];

  // Filtres
  const filters: FilterConfig[] = [
    {
      id: "session",
      value: sessionFilter,
      placeholder: "Toutes les sessions",
      options: [
        { label: "Toutes les sessions", value: "all" },
        { label: "Samedi 14", value: "Samedi 14" },
        { label: "Dimanche 15", value: "Dimanche 15" },
      ],
      onChange: (value: string) => {
        setSessionFilter(value);
        setCurrentPage(1);
      },
      className: "w-full min-w-0",
    },
    {
      id: "status",
      value: statusFilter,
      placeholder: "Tous les états",
      options: [
        { label: "Tous les états", value: "all" },
        { label: "Confirmé", value: "confirmed" },
        { label: "En attente", value: "pending" },
        { label: "Annulé", value: "cancelled" },
        { label: "Expiré", value: "expired" },
      ],
      onChange: (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
      },
      className: "w-full min-w-0",
    },
    {
      id: "presence",
      value: presenceFilter,
      placeholder: "En salle et en ligne",
      options: [
        { label: "En salle et en ligne", value: "all" },
        { label: "En salle", value: "onsite" },
        { label: "En ligne", value: "online" },
      ],
      onChange: (value: string) => {
        setPresenceFilter(value);
        setCurrentPage(1);
      },
      className: "w-full min-w-0",
    },
  ];

  // Filtrage
  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment: AppointmentData) => {
      const search = searchValue.toLowerCase().trim();

      const matchesSearch =
        !search ||
        appointment.requester.name.toLowerCase().includes(search) ||
        appointment.requester.organization.toLowerCase().includes(search) ||
        appointment.participant.name.toLowerCase().includes(search) ||
        appointment.participant.organization.toLowerCase().includes(search) ||
        appointment.table.toLowerCase().includes(search);

      const matchesSession =
        sessionFilter === "all" ||
        appointment.session === sessionFilter;

      const matchesStatus =
        statusFilter === "all" ||
        appointment.status === statusFilter;

      const matchesPresence =
        presenceFilter === "all" ||
        appointment.presence === presenceFilter;

      return (
        matchesSearch &&
        matchesSession &&
        matchesStatus &&
        matchesPresence
      );
    });
  }, [
    appointments,
    searchValue,
    sessionFilter,
    statusFilter,
    presenceFilter,
  ]);

  // Pagination
  const totalItems = filteredAppointments.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  const currentAppointments = filteredAppointments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Changement d'onglet
  const handleTabChange = (value: AppointmentTab) => {
    setActiveTab(value);
    setCurrentPage(1);
  };

  // Gestion d'un rendez-vous
  const handleManageAppointment = (
    event: MouseEvent<HTMLButtonElement>,
    appointment: AppointmentData
  ) => {
    event.stopPropagation();
    onManageAppointment?.(appointment);
  };

  // Colonnes du tableau desktop
  const columns: DataTableColumn<AppointmentData>[] = [
    {
      key: "date",
      header: "Créneau",
      showSortIcon: true,
      className: "whitespace-normal",
      render: (row: AppointmentData) => (
        <span className="break-words text-sm font-medium text-[#596579]">
          {row.date}, {row.time}
        </span>
      ),
    },
    {
      key: "table",
      header: "Lieu",
      className: "whitespace-normal",
      render: (row: AppointmentData) => (
        <span className="break-words text-sm font-medium text-[#596579]">
          {row.table}
        </span>
      ),
    },
    {
      key: "participants",
      header: "Participants",
      className: "whitespace-normal",
      render: (row: AppointmentData) => (
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:items-center">
          {/* Demandeur */}
          <div className="flex w-full min-w-0 items-center gap-2">
            <div
              className="flex size-9 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: row.requester.avatarColor,
              }}
            >
              <UserRound size={22} className="text-white/80" />
            </div>

            <div className="min-w-0">
              <p className="break-words text-sm font-bold text-[#202A44]">
                {row.requester.name}
              </p>
              <p className="text-xs text-[#667085]">
                demandeur
              </p>
            </div>
          </div>

          <div className="hidden xl:flex xl:justify-center">
            <ArrowRight
              size={18}
              className="shrink-0 text-[#667085]"
            />
          </div>

          {/* Participant */}
          <div className="flex w-full min-w-0 items-center gap-2">
            <div
              className="flex size-9 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: row.participant.avatarColor,
              }}
            >
              <UserRound size={22} className="text-white/80" />
            </div>

            <div className="min-w-0">
              <p className="break-words text-sm font-bold text-[#202A44]">
                {row.participant.name}
              </p>
              <p className="break-words text-xs text-[#667085]">
                {row.participant.organization}
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "État",
      className: "whitespace-normal",
      render: (row: AppointmentData) => {
        const config = statusConfig[row.status];

        return (
          <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
            <StatusBadge
              status={config.status}
              label={row.statusLabel ?? config.label}
            />

            {row.createdByBcd && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5DF] px-2.5 py-1 text-xs font-semibold text-[#866316]">
                <ShieldCheck size={15} className="shrink-0" />
                Créé par BCD
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "actions",
      header: "",
      align: "center",
      className: "whitespace-nowrap",
      render: (row: AppointmentData) => (
        <button
          type="button"
          onClick={(event) => handleManageAppointment(event, row)}
          aria-label={`Gérer le rendez-vous de ${row.requester.name}`}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#EEF1F6] hover:text-[#303A75]"
        >
          <List size={21} />
        </button>
      ),
    },
  ];

  return (
    <div
      className={`w-full min-w-0 max-w-full space-y-5 sm:space-y-6 ${className ?? ""}`}
    >
      {/* Statistiques */}
      <div className="w-full min-w-0">
        <StatsOverview
          stats={stats}
          className="w-full min-w-0 grid-cols-1 xl:grid-cols-4"
        />
      </div>

      {/* Onglets et information */}
      <div className="w-full min-w-0 space-y-3">
        <div className="w-full min-w-0">
          <FilterTabs
            tabs={tabs}
            value={activeTab}
            onChange={handleTabChange}
            size="compact"
          />
        </div>

        <div className="w-full min-w-0">
          <InfoNote
            message="Vous pouvez accepter, refuser, déplacer, annuler un rendez-vous ou réassigner une table à la place des participants : les deux sont prévenus, l’action est tracée."
            className="flex items-start gap-2 text-sm leading-6 sm:text-base"
          />
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="w-full min-w-0">
        <Filters
          searchValue={searchValue}
          onSearchChange={(value: string) => {
            setSearchValue(value);
            setCurrentPage(1);
          }}
          searchPlaceholder="Participant, structure, table..."
          filters={filters}
          className="w-full min-w-0"
        />
      </div>

      {/* Cartes mobile et tablette */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 lg:hidden sm:grid-cols-2">
        {currentAppointments.map((appointment) => {
          const config = statusConfig[appointment.status];

          return (
            <div
              key={appointment.id}
              className="w-full min-w-0 rounded-xl border border-[#DDE3ED] bg-white p-4"
            >
              {/* En-tête de la carte */}
              <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-words font-semibold text-[#202A44]">
                    {appointment.date}
                  </p>
                  <p className="text-sm text-[#667085]">
                    {appointment.time}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(event) =>
                    handleManageAppointment(event, appointment)
                  }
                  aria-label={`Gérer le rendez-vous de ${appointment.requester.name}`}
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#667085] transition hover:bg-[#F0F3FA]"
                >
                  <List size={20} />
                </button>
              </div>

              <div className="space-y-3 border-t border-[#E1E5EB] pt-3">
                {/* Participants */}
                <div className="min-w-0 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                    Participants
                  </p>

                  {/* Demandeur */}
                  <div className="flex min-w-0 items-center gap-2">
                    <div
                      className="flex size-9 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: appointment.requester.avatarColor,
                      }}
                    >
                      <UserRound size={20} className="text-white/80" />
                    </div>

                    <div className="min-w-0">
                      <p className="break-words text-sm font-bold text-[#202A44]">
                        {appointment.requester.name}
                      </p>
                      <p className="text-xs text-[#667085]">
                        Demandeur
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-3">
                    <ArrowRight
                      size={16}
                      className="text-[#98A2B3]"
                    />
                    <span className="text-xs text-[#667085]">
                      Rendez-vous avec
                    </span>
                  </div>

                  {/* Participant */}
                  <div className="flex min-w-0 items-center gap-2">
                    <div
                      className="flex size-9 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: appointment.participant.avatarColor,
                      }}
                    >
                      <UserRound size={20} className="text-white/80" />
                    </div>

                    <div className="min-w-0">
                      <p className="break-words text-sm font-bold text-[#202A44]">
                        {appointment.participant.name}
                      </p>
                      <p className="break-words text-xs text-[#667085]">
                        {appointment.participant.organization}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Informations complémentaires */}
                <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-4 border-t border-[#E1E5EB] pt-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#667085]">Lieu</p>
                    <p className="break-words text-sm font-medium text-[#596579]">
                      {appointment.table}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#667085]">Session</p>
                    <p className="break-words text-sm font-medium text-[#596579]">
                      {appointment.session}
                    </p>
                  </div>

                  <div className="col-span-2 min-w-0">
                    <p className="mb-1 text-xs text-[#667085]">État</p>
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <StatusBadge
                        status={config.status}
                        label={appointment.statusLabel ?? config.label}
                      />

                      {appointment.createdByBcd && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF5DF] px-2.5 py-1 text-xs font-semibold text-[#866316]">
                          <ShieldCheck size={14} className="shrink-0" />
                          Créé par BCD
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {currentAppointments.length === 0 && (
          <div className="col-span-full rounded-xl border border-[#DDE3ED] bg-white px-4 py-8 text-center text-sm text-[#667085]">
            Aucun rendez-vous ne correspond à vos critères.
          </div>
        )}
      </div>

      {/* Tableau desktop */}
      <div className="hidden w-full min-w-0 overflow-hidden rounded-xl border border-[#DDE3ED] bg-white lg:block lg:rounded-2xl">
        <div className="w-full min-w-0">
          <DataTable<AppointmentData>
            columns={columns}
            data={currentAppointments}
            getRowKey={(row: AppointmentData) => row.id}
            emptyMessage="Aucun rendez-vous ne correspond à vos critères."
            className="w-full"
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="w-full min-w-0 rounded-xl border border-[#DDE3ED] bg-white px-3 py-3 sm:px-5">
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          totalPages={totalPages}
          onPageChange={(page: number) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
}
