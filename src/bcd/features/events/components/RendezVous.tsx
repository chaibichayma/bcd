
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
  appointments = defaultAppointments,
  onManageAppointment,
}: RendezVousProps) {
  const [activeTab, setActiveTab] =
    useState<AppointmentTab>("all");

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
      className: "min-w-[190px]",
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
      className: "min-w-[175px]",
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
      className: "min-w-[210px]",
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

  // Colonnes du tableau
  const columns: DataTableColumn<AppointmentData>[] = [
    {
      key: "date",
      header: "Créneau",
      showSortIcon: true,
      className: "min-w-[205px]",
      render: (row: AppointmentData) => (
        <span className="whitespace-nowrap text-base font-medium text-[#596579]">
          {row.date}, {row.time}
        </span>
      ),
    },
    {
      key: "table",
      header: "Lieu",
      className: "min-w-[115px]",
      render: (row: AppointmentData) => (
        <span className="whitespace-nowrap text-base font-medium text-[#596579]">
          {row.table}
        </span>
      ),
    },
    {
      key: "participants",
      header: "Participants",
      className: "min-w-[570px]",
      render: (row: AppointmentData) => (
        <div className="flex items-center gap-3">

          {/* Demandeur */}
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: row.requester.avatarColor,
              }}
            >
              <UserRound size={25} className="text-white/80" />
            </div>

            <div className="min-w-0">
              <p className="whitespace-nowrap text-base font-bold text-[#202A44]">
                {row.requester.name}
              </p>

              <p className="whitespace-nowrap text-sm text-[#667085]">
                demandeur
              </p>
            </div>
          </div>

          <ArrowRight
            size={18}
            className="shrink-0 text-[#667085]"
          />

          {/* Participant */}
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: row.participant.avatarColor,
              }}
            >
              <UserRound size={25} className="text-white/80" />
            </div>

            <div className="min-w-0">
              <p className="whitespace-nowrap text-base font-bold text-[#202A44]">
                {row.participant.name}
              </p>

              <p className="max-w-[220px] truncate text-sm text-[#667085]">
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
      className: "min-w-[310px]",
      render: (row: AppointmentData) => {
        const config: AppointmentBadgeConfig =
          statusConfig[row.status];

        return (
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              status={config.status}
              label={row.statusLabel ?? config.label}
            />

            {row.createdByBcd && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5DF] px-2.5 py-1 text-sm font-semibold text-[#866316]">
                <ShieldCheck size={15} />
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
      align: "right",
      className: "w-[55px]",
      render: (row: AppointmentData) => (
        <button
          type="button"
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.stopPropagation();
            onManageAppointment?.(row);
          }}
          aria-label={`Gérer le rendez-vous de ${row.requester.name}`}
          className="flex size-9 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#EEF1F6] hover:text-[#303A75]"
        >
          <List size={21} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">

      {/* Statistiques */}
      <StatsOverview
        stats={stats}
        className="xl:grid-cols-4"
      />

      {/* Onglets et information */}
      <div className="space-y-3">
        <FilterTabs
          tabs={tabs}
          value={activeTab}
          onChange={handleTabChange}
          size="compact"
        />

        <InfoNote
          message="Vous pouvez accepter, refuser, déplacer, annuler un rendez-vous ou réassigner une table à la place des participants : les deux sont prévenus, l’action est tracée."
          className="flex items-start gap-2 text-lg"
        />
      </div>

      {/* Recherche et filtres */}
      <Filters
        searchValue={searchValue}
        onSearchChange={(value: string) => {
          setSearchValue(value);
          setCurrentPage(1);
        }}
        searchPlaceholder="Participant, structure, table..."
        filters={filters}
        className="w-full"
      />

      {/* Tableau */}
      <div className="overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white">

        <DataTable<AppointmentData>
          columns={columns}
          data={currentAppointments}
          getRowKey={(row: AppointmentData) => row.id}
          emptyMessage="Aucun rendez-vous ne correspond à vos critères."
          className="w-full"
        />

        {/* Pagination */}
        <div className="border-t border-[#E1E5EB] px-5 py-3">
          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={(page: number) => setCurrentPage(page)}
          />
        </div>

      </div>
    </div>
  );
}
