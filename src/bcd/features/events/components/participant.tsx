
import { useMemo, useState } from "react";
import type { MouseEvent } from "react";

import {
  Check,
  X,
  UserRound,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { ProgressBar } from "@/components/common/progress-bar";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { AppButton } from "@/components/common/app-button";
import { SelectionToolbar } from "@/components/common/selection-toolbar";
import { Pagination } from "@/components/common/pagination";
import { DetailsCard } from "@/components/common/details-card";
import { ProfileField } from "@/components/common/profile-field";

import { defaultParticipants } from "../data/participants.data";

import type {
  ParticipantData,
  ParticipantFilter,
  ParticipantProps,
  ParticipantTab,
} from "../types/events.types";

export function Participant({
  accepted = 184,
  total = 200,
  pending = 12,
  refused = 9,
  deadline = "7 nov.",
  participants = defaultParticipants,
  onFilterChange,
  onAccept,
  onReject,
  onAccountClick,
  onBulkAccept,
  onBulkReject,
}: ParticipantProps) {
  const [activeFilter, setActiveFilter] =
    useState<ParticipantFilter>("pending");

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const [selectedParticipantId, setSelectedParticipantId] =
    useState<number | null>(1);

  const [currentPage, setCurrentPage] = useState(1);

  const [searchValue, setSearchValue] = useState("");

  const [selectedCountry, setSelectedCountry] = useState("all");

  const [selectedPreference, setSelectedPreference] = useState("all");

  const [selectedProfile, setSelectedProfile] = useState("all");

  const pageSize = 3;

  const countryOptions = useMemo(
    () => [
      { label: "Tous les pays", value: "all" },
      ...Array.from(
        new Set(participants.map((item) => item.country))
      ).map((country) => ({
        label: country,
        value: country,
      })),
    ],
    [participants]
  );

  const preferenceOptions = [
    { label: "Toutes les présences", value: "all" },
    { label: "En salle", value: "En salle" },
    { label: "En ligne", value: "En ligne" },
    { label: "Les deux", value: "Les deux" },
  ];

  const profileOptions = useMemo(
    () => [
      { label: "Tous les profils", value: "all" },
      ...Array.from(
        new Set(participants.map((item) => item.profileStatus))
      ).map((profile) => ({
        label: profile,
        value: profile,
      })),
    ],
    [participants]
  );

  const filters: FilterConfig[] = [
    {
      id: "country",
      value: selectedCountry,
      placeholder: "Tous les pays",
      options: countryOptions,
      onChange: (value) => {
        setSelectedCountry(value);
        setCurrentPage(1);
        setSelectedIds([]);
      },
      className: "min-w-[190px]",
    },
    {
      id: "preference",
      value: selectedPreference,
      placeholder: "Toutes les présences",
      options: preferenceOptions,
      onChange: (value) => {
        setSelectedPreference(value);
        setCurrentPage(1);
        setSelectedIds([]);
      },
      className: "min-w-[240px]",
    },
    {
      id: "profile",
      value: selectedProfile,
      placeholder: "Tous les profils",
      options: profileOptions,
      onChange: (value) => {
        setSelectedProfile(value);
        setCurrentPage(1);
        setSelectedIds([]);
      },
      className: "min-w-[200px]",
    },
  ];

  const statusParticipants = useMemo(
    () =>
      participants.filter(
        (participant: ParticipantData) =>
          participant.status === activeFilter
      ),
    [participants, activeFilter]
  );

  const filteredParticipants = useMemo(() => {
    return statusParticipants.filter(
      (participant: ParticipantData) => {
        const search = searchValue.toLowerCase().trim();

        const matchesSearch =
          !search ||
          participant.name.toLowerCase().includes(search) ||
          participant.organization.toLowerCase().includes(search);

        const matchesCountry =
          selectedCountry === "all" ||
          participant.country === selectedCountry;

        const matchesPreference =
          selectedPreference === "all" ||
          participant.preference === selectedPreference;

        const matchesProfile =
          selectedProfile === "all" ||
          participant.profileStatus === selectedProfile;

        return (
          matchesSearch &&
          matchesCountry &&
          matchesPreference &&
          matchesProfile
        );
      }
    );
  }, [
    statusParticipants,
    searchValue,
    selectedCountry,
    selectedPreference,
    selectedProfile,
  ]);

  const totalItems = filteredParticipants.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const currentParticipants = filteredParticipants.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const selectedParticipant =
    filteredParticipants.find(
      (participant: ParticipantData) =>
        participant.id === selectedParticipantId
    ) ??
    currentParticipants[0] ??
    filteredParticipants[0];

  const tabs: ParticipantTab[] = [
    {
      label: `En attente  ${pending}`,
      value: "pending",
    },
    {
      label: `Acceptées  ${accepted}`,
      value: "accepted",
    },
    {
      label: `Refusées  ${refused}`,
      value: "refused",
    },
  ];

  const currentPageIds = currentParticipants.map(
    (participant: ParticipantData) => participant.id
  );

  const allSelected =
    currentPageIds.length > 0 &&
    currentPageIds.every((id: number) =>
      selectedIds.includes(id)
    );

  const toggleSelection = (id: number) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAll = () => {
    setSelectedIds((previous) =>
      allSelected
        ? previous.filter((id) => !currentPageIds.includes(id))
        : [...new Set([...previous, ...currentPageIds])]
    );
  };

  const handleFilterChange = (value: ParticipantFilter) => {
    setActiveFilter(value);
    setCurrentPage(1);
    setSelectedIds([]);
    setSelectedParticipantId(null);

    onFilterChange?.(value);
  };

  const handleAccept = (participant: ParticipantData) => {
    onAccept?.(participant);

    setSelectedIds((previous) =>
      previous.filter((id) => id !== participant.id)
    );
  };

  const handleReject = (participant: ParticipantData) => {
    onReject?.(participant);

    setSelectedIds((previous) =>
      previous.filter((id) => id !== participant.id)
    );
  };

  const handleBulkAccept = () => {
    onBulkAccept?.(selectedIds);
    setSelectedIds([]);
  };

  const handleBulkReject = () => {
    onBulkReject?.(selectedIds);
    setSelectedIds([]);
  };

  const columns: DataTableColumn<ParticipantData>[] = [
    {
      key: "selection",
      header: (
        <input
          type="checkbox"
          checked={allSelected}
          onChange={toggleAll}
          aria-label="Tout sélectionner"
          className="size-5 cursor-pointer accent-[#303A75]"
        />
      ),
      className: "w-[55px]",
      render: (row: ParticipantData) => (
        <input
          type="checkbox"
          checked={selectedIds.includes(row.id)}
          onChange={() => toggleSelection(row.id)}
          aria-label={`Sélectionner ${row.name}`}
          className="size-5 cursor-pointer accent-[#303A75]"
        />
      ),
    },
    {
      key: "participant",
      header: "Participant",
      className: "min-w-[260px]",
      render: (row: ParticipantData) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E8EFF8] text-[#9CB4CF]">
            <UserRound size={25} />
          </div>

          <div className="min-w-0">
            <p className="break-words text-base font-bold text-[#252D45] sm:text-lg">
              {row.name}
            </p>

            <p className="break-words text-sm font-medium text-[#788397]">
              {row.organization} · {row.country}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "preference",
      header: "Préférence",
      className: "whitespace-nowrap",
      render: (row: ParticipantData) => (
        <span className="text-sm font-medium text-[#596579] sm:text-base">
          {row.preference}
        </span>
      ),
    },
    {
      key: "requestDate",
      header: "Demande",
      showSortIcon: true,
      className: "whitespace-nowrap",
      render: (row: ParticipantData) => (
        <span className="text-sm font-medium text-[#596579] sm:text-base">
          {row.requestDate.split(",")[0]}
        </span>
      ),
    },
    {
      key: "reject",
      header: "",
      align: "center",
      className: "w-12",
      render: (row: ParticipantData) => (
        <button
          type="button"
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.stopPropagation();
            handleReject(row);
          }}
          aria-label={`Refuser ${row.name}`}
          className="flex size-9 items-center justify-center rounded-lg text-[#596579] hover:bg-red-50 hover:text-red-600"
        >
          <X size={22} />
        </button>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      className: "w-[155px]",
      render: (row: ParticipantData) => (
        <AppButton
          type="button"
          variant="burgundy"
          label="Accepter"
          icon={<Check size={19} />}
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.stopPropagation();
            handleAccept(row);
          }}
          className="h-12 w-full px-3 text-base"
        />
      ),
    },
  ];

  return (
    <div className="w-full min-w-0 max-w-full space-y-4">

      {/* Progression des inscriptions */}
      <WhiteCard className="flex w-full min-w-0 flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-lg font-bold text-[#26334D] sm:text-xl">
            {accepted} acceptés sur {total}
          </p>

          <p className="break-words text-sm font-medium text-[#697586] sm:text-base lg:text-lg">
            {pending} demandes à valider · date limite le {deadline}
          </p>
        </div>

        <div className="w-full min-w-0 lg:w-[55%] lg:shrink-0">
          <ProgressBar
            value={accepted}
            max={total}
            trackClassName="h-2.5 bg-[#E5EAF1]"
            barClassName="bg-[#761C20]"
          />
        </div>
      </WhiteCard>

      {/* Onglets des participants */}
      <div className="w-full min-w-0 overflow-x-auto">
        <div className="min-w-0">
          <FilterTabs
            tabs={tabs}
            value={activeFilter}
            onChange={handleFilterChange}
            size="compact"
          />
        </div>
      </div>

      {/* Filtres de recherche */}
      <div className="w-full min-w-0">
        <Filters
          searchValue={searchValue}
          onSearchChange={(value: string) => {
            setSearchValue(value);
            setCurrentPage(1);
            setSelectedIds([]);
          }}
          searchPlaceholder="Nom, structure..."
          filters={filters}
          className="w-full min-w-0"
        />
      </div>

      {/* Tableau et fiche participant */}
      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,440px)] xl:gap-5">

        {/* Tableau */}
        <WhiteCard className="w-full min-w-0 !overflow-hidden !p-0">
          <SelectionToolbar
            selectedCount={selectedIds.length}
            actions={[
              {
                label: "Accepter",
                icon: <Check size={18} />,
                onClick: handleBulkAccept,
              },
              {
                label: "Refuser",
                icon: <X size={18} />,
                variant: "danger",
                onClick: handleBulkReject,
              },
            ]}
            onDeselect={() => setSelectedIds([])}
          />

          <div className="w-full min-w-0 overflow-x-auto">
            <DataTable<ParticipantData>
              columns={columns}
              data={currentParticipants}
              getRowKey={(row: ParticipantData) => row.id}
              emptyMessage="Aucun participant ne correspond à votre recherche."
              className="w-full"
              onRowClick={(row: ParticipantData) =>
                setSelectedParticipantId(row.id)
              }
            />
          </div>

          {/* Pagination */}
          <div className="border-t border-[#E1E5EB] px-3 py-3 sm:px-4">
            <Pagination
              currentPage={currentPage}
              totalItems={totalItems}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={(page: number) => {
                setCurrentPage(page);
                setSelectedIds([]);
                setSelectedParticipantId(null);
              }}
            />
          </div>
        </WhiteCard>

        {/* Fiche détaillée */}
        {selectedParticipant && (
          <div className="w-full min-w-0">
            <DetailsCard
              className="w-full min-w-0"
              headerClassName="!px-4 !pb-4 !pt-4 sm:!px-5 md:!px-7 md:!pt-6"
              contentClassName="!min-w-0 !px-4 !pb-5 sm:!px-5 md:!px-7 md:!pb-7"
              footerClassName="!flex-col !items-stretch !gap-3 !px-4 !py-4 sm:!px-5 md:!px-7 md:!py-5"
              header={
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E8EFF8] text-[#9CB4CF] sm:size-14">
                    <UserRound size={28} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="break-words text-xl font-bold text-[#202A44] sm:text-2xl">
                      {selectedParticipant.name}
                    </h2>

                    <p className="break-words text-sm font-medium text-[#667085] sm:text-base md:text-lg">
                      {selectedParticipant.role}
                    </p>
                  </div>
                </div>
              }
              footer={
                <>
                  <AppButton
                    type="button"
                    variant="outline-blue"
                    label="Fiche du compte"
                    onClick={() =>
                      onAccountClick?.(selectedParticipant)
                    }
                    className="h-12 w-full justify-start px-4 text-sm sm:h-14 sm:px-5 sm:text-base"
                  />

                  <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row">
                    <AppButton
                      type="button"
                      variant="outline-blue"
                      label="Refuser"
                      icon={<X size={20} />}
                      onClick={() =>
                        handleReject(selectedParticipant)
                      }
                      className="h-12 w-full min-w-0 border-[#D9A5A5] bg-transparent text-sm text-[#A52A32] hover:bg-red-50 hover:text-[#A52A32] sm:h-14 sm:flex-1 sm:text-base"
                    />

                    <AppButton
                      type="button"
                      variant="burgundy"
                      label="Accepter"
                      icon={<Check size={20} />}
                      onClick={() =>
                        handleAccept(selectedParticipant)
                      }
                      className="h-12 w-full min-w-0 sm:h-14 sm:flex-1"
                    />
                  </div>
                </>
              }
            >
              <div className="w-full min-w-0 space-y-0">
                <ProfileField
                  label="Structure"
                  value={`${selectedParticipant.organization}, ${selectedParticipant.country}`}
                  visibility="public"
                  showVisibility={false}
                />

                <ProfileField
                  label="Profil"
                  value={selectedParticipant.profileStatus}
                  visibility="private"
                  showVisibility={false}
                />

                <ProfileField
                  label="Préférence"
                  value={selectedParticipant.preference}
                  visibility="members"
                  showVisibility={false}
                />

                <ProfileField
                  label="Objectifs cochés"
                  value={selectedParticipant.objectives}
                  visibility="private"
                  showVisibility={false}
                />

                <ProfileField
                  label="Message"
                  value={selectedParticipant.message}
                  visibility="private"
                  showVisibility={false}
                />

                <ProfileField
                  label="Demande"
                  value={selectedParticipant.requestDate}
                  visibility="private"
                  showVisibility={false}
                />
              </div>
            </DetailsCard>
          </div>
        )}
      </div>
    </div>
  );
}
