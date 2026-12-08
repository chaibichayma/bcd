
import { useState, type ChangeEvent } from "react";
import { ArrowRight, Plus } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { DataTable } from "@/components/common/data-table";
import { AppButton } from "@/components/common/app-button";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { InputField } from "@/components/common/input-field";

import type { DataTableColumn } from "@/components/common/data-table";
import type { SeoRedirect } from "../types/seo-redirect.types";

interface RecentRedirectsProps {
  redirects: SeoRedirect[];
  onAdd: (redirect: Omit<SeoRedirect, "id" | "visits">) => void;
}

export function RecentRedirects({
  redirects,
  onAdd,
}: RecentRedirectsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [oldUrl, setOldUrl] = useState("");
  const [newUrl, setNewUrl] = useState("");

  const handleClose = () => {
    setIsDialogOpen(false);
    setOldUrl("");
    setNewUrl("");
  };

  const handleAdd = () => {
    onAdd({
      oldUrl: oldUrl.trim(),
      newUrl: newUrl.trim(),
      origin: "Manuelle",
    });

    handleClose();
  };

  const columns: DataTableColumn<SeoRedirect>[] = [
    {
      key: "oldUrl",
      header: "ANCIENNE ADRESSE",
      render: (redirect: SeoRedirect) => (
        <code className="rounded-md bg-[#F2F5FA] px-2 py-1 font-sans text-base text-[#303A75]">
          {redirect.oldUrl}
        </code>
      ),
    },
    {
      key: "newUrl",
      header: "NOUVELLE ADRESSE",
      render: (redirect: SeoRedirect) => (
        <code className="rounded-md bg-[#F2F5FA] px-2 py-1 font-sans text-base text-[#303A75]">
          {redirect.newUrl}
        </code>
      ),
    },
    {
      key: "origin",
      header: "ORIGINE",
      render: (redirect: SeoRedirect) => (
        <span className="text-base text-[#505B73]">
          {redirect.origin}
        </span>
      ),
    },
    {
      key: "visits",
      header: "VISITES (30 JOURS)",
      align: "right",
      render: (redirect: SeoRedirect) => (
        <span className="text-base text-[#505B73]">
          {redirect.visits.toLocaleString("fr-FR")}
        </span>
      ),
    },
  ];

  return (
    <>
      <DetailsCard
        header={
          <div className="px-7 pb-5 pt-6">
            <SummaryHeader
              title="Redirections récentes"
              icon={
                <ArrowRight
                  size={23}
                  className="text-[#303A75]"
                />
              }
              titleClassName="text-2xl font-bold text-[#202A44]"
            />
          </div>
        }
        contentClassName="!px-7 !pb-6"
        footer={
          <AppButton
            variant="secondary"
            label="Ajouter une redirection"
            icon={<Plus size={20} />}
            onClick={() => setIsDialogOpen(true)}
            className="h-14 px-5 text-lg"
          />
        }
        footerClassName="justify-start"
      >
        <div className="w-full overflow-x-auto rounded-xl border border-[#DDE3ED]">
          <div className="min-w-[850px]">
            <DataTable<SeoRedirect>
              columns={columns}
              data={redirects}
              getRowKey={(redirect: SeoRedirect) => redirect.id}
              emptyMessage="Aucune redirection récente."
            />
          </div>
        </div>
      </DetailsCard>

      <ConfirmationDialog
        open={isDialogOpen}
        onClose={handleClose}
        onConfirm={handleAdd}
        title="Ajouter une redirection"
        description={
          <div className="space-y-5">
            <p>
              Indiquez l'ancienne adresse et la nouvelle adresse
              vers laquelle les visiteurs seront redirigés.
            </p>

            <InputField
              label="Ancienne adresse"
              value={oldUrl}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setOldUrl(event.target.value)
              }
              placeholder="/ancienne-adresse"
              required
            />

            <InputField
              label="Nouvelle adresse"
              value={newUrl}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setNewUrl(event.target.value)
              }
              placeholder="/nouvelle-adresse"
              required
            />
          </div>
        }
        icon={<Plus size={24} />}
        confirmLabel="Ajouter la redirection"
        cancelLabel="Annuler"
        variant="primary"
      />
    </>
  );
}
