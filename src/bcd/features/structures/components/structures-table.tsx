
import { useMemo, useState } from "react";
import { CircleCheck, KeyRound } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { AppButton } from "@/components/common/app-button";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import { cn } from "@/lib/utils";
import type { OrphanStructure } from "../types/structures.types";

// Membres rattachés à une structure
interface AttachedMember {
  id: number;
  name: string;
  role: string;
  attachedSince: string;
}

// Structure avec ses membres disponibles
interface OrphanStructureWithMembers extends OrphanStructure {
  attachedMembers: AttachedMember[];
}

interface StructuresTableProps {
  structures: OrphanStructureWithMembers[];
  onDesignateAdmin: (structureId: number, memberId: number) => void;
}

// Carte réutilisable pour sélectionner un membre
interface MemberOptionCardProps {
  member: AttachedMember;
  selected: boolean;
  onSelect: () => void;
}

function MemberOptionCard({
  member,
  selected,
  onSelect,
}: MemberOptionCardProps) {
  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        "flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-all duration-200",
        selected
          ? "border-[#303A75] bg-[#F5F7FC]"
          : "border-[#DCE1EA] bg-white hover:border-[#303A75]"
      )}
    >
      {/* Radio */}
      <div
        className={cn(
          "mt-1 flex size-[22px] shrink-0 items-center justify-center rounded-full border",
          selected
            ? "border-[#303A75]"
            : "border-[#98A2B3]"
        )}
      >
        {selected && (
          <div className="size-3 rounded-full bg-[#303A75]" />
        )}
      </div>

      {/* Informations du membre */}
      <div className="min-w-0">
        <p className="text-lg font-bold text-[#202A44]">
          {member.name}
        </p>

        <p className="text-base text-[#667085]">
          {member.role} · rattaché depuis {member.attachedSince}
        </p>
      </div>
    </div>
  );
}

export function StructuresTable({
  structures,
  onDesignateAdmin,
}: StructuresTableProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const [selectedStructure, setSelectedStructure] =
    useState<OrphanStructureWithMembers | null>(null);

  const [selectedMemberId, setSelectedMemberId] =
    useState<number | null>(null);

  // Ouvrir le dialogue
  const handleOpenDialog = (structure: OrphanStructureWithMembers) => {
    setSelectedStructure(structure);

    // Sélectionner le premier membre par défaut
    setSelectedMemberId(
      structure.attachedMembers[0]?.id ?? null
    );

    setDialogOpen(true);
  };

  // Fermer le dialogue
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedStructure(null);
    setSelectedMemberId(null);
  };

  // Confirmer la désignation
  const handleConfirm = () => {
    if (!selectedStructure || selectedMemberId === null) return;

    onDesignateAdmin(
      selectedStructure.id,
      selectedMemberId
    );
  };

  // Colonnes du tableau
  const columns = useMemo<DataTableColumn<OrphanStructureWithMembers>[]>(
    () => [
      {
        key: "structure",
        header: "Structure",
        className: "min-w-[230px]",
        render: (structure) => {
          const Icon = structure.icon;

          return (
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#34415F] text-white">
                <Icon size={23} />
              </div>

              <div className="flex min-w-0 flex-col">
                <span className="font-bold text-[#202A44]">
                  {structure.name}
                </span>

                <span className="text-sm text-gray-500">
                  {structure.country} · compte de service BCD
                </span>
              </div>
            </div>
          );
        },
      },
      {
        key: "cause",
        header: "Cause de la rupture",
        className: "min-w-[300px]",
        render: (structure) => (
          <span className="whitespace-normal text-base text-[#596579]">
            {structure.cause}
          </span>
        ),
      },
      {
        key: "since",
        header: "Depuis",
        showSortIcon: true,
        className: "min-w-[150px]",
      },
      {
        key: "members",
        header: "Membres rattachés",
        align: "center",
        className: "min-w-[150px]",
      },
      {
        key: "actions",
        header: "",
        align: "right",
        className: "min-w-[280px]",
        render: (structure) => (
          <AppButton
            variant="primary"
            label="Désigner un administrateur"
            icon={<KeyRound size={19} />}
            onClick={() => handleOpenDialog(structure)}
            className="h-14 whitespace-nowrap rounded-lg px-5 text-base font-bold"
          />
        ),
      },
    ],
    [],
  );

  const selectedMember = selectedStructure?.attachedMembers.find(
    (member) => member.id === selectedMemberId
  );

  return (
    <>
      {/* Tableau ou EmptyState */}
      {structures.length === 0 ? (
        <EmptyState
          icon={CircleCheck}
          title="Aucune structure orpheline"
          description="Toutes les structures ont au moins un administrateur. Les structures qui n’en comptent qu’un restent listées ci-dessous en vigilance."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
          <DataTable
            columns={columns}
            data={structures}
            getRowKey={(structure) => structure.id}
            emptyMessage="Aucune structure orpheline."
          />
        </div>
      )}

      {/* Dialogue de désignation */}
      {selectedStructure && (
        <ConfirmationDialog
          open={dialogOpen}
          onClose={handleCloseDialog}
          onConfirm={handleConfirm}
          title={`Désigner un administrateur pour ${selectedStructure.name}`}
          description={
            <div className="flex flex-col gap-3">
              <p>
                Choisissez parmi les membres encore rattachés.
                La personne est prévenue par email ; la structure
                quitte le compte de service.
              </p>

              <div
                role="radiogroup"
                aria-label="Choisir un administrateur"
                className="flex flex-col gap-3"
              >
                {selectedStructure.attachedMembers.map((member) => (
                  <MemberOptionCard
                    key={member.id}
                    member={member}
                    selected={selectedMemberId === member.id}
                    onSelect={() => setSelectedMemberId(member.id)}
                  />
                ))}
              </div>
            </div>
          }
          icon={<KeyRound size={23} />}
          confirmLabel={
            selectedMember
              ? `Désigner ${selectedMember.name}`
              : "Désigner un administrateur"
          }
          cancelLabel="Annuler"
          variant="primary"
        />
      )}
    </>
  );
}
