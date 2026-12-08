
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import type { DataTableColumn } from "@/components/common/data-table";
import type { SeoModel } from "../types/seo.types";

interface SeoModelsTableProps {
  models: SeoModel[];
}

export function SeoModelsTable({ models }: SeoModelsTableProps) {
  const navigate = useNavigate();

  const columns: DataTableColumn<SeoModel>[] = [
    {
      key: "type",
      header: "TYPE DE CONTENU",
      render: (model: SeoModel) => (
        <span className="font-semibold text-[#505B73]">
          {model.type}
        </span>
      ),
    },
    {
      key: "titleTemplate",
      header: "MODÈLE DE TITRE",
      render: (model: SeoModel) => (
        <code className="rounded-md bg-[#F2F5FA] px-2 py-1 font-sans text-base text-[#303A75]">
          {model.titleTemplate}
        </code>
      ),
    },
    {
      key: "urlTemplate",
      header: "MODÈLE D’ADRESSE",
      render: (model: SeoModel) => (
        <code className="rounded-md bg-[#F2F5FA] px-2 py-1 font-sans text-base text-[#303A75]">
          {model.urlTemplate}
        </code>
      ),
    },
    {
      key: "indexed",
      header: "INDEXÉ",
      align: "center",
      render: (model: SeoModel) => (
        <StatusBadge
          status={model.indexed ? "success" : "danger"}
          label={model.indexed ? "Oui" : "Non"}
        />
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (model: SeoModel) => (
        <AppButton
          variant="secondary"
          label="Modifier"
          icon={<Pencil size={18} />}
          onClick={() =>
            navigate(`/bcd/settings/seo/${model.id}/edit`)
          }
          className="h-14 px-5 text-lg"
        />
      ),
    },
  ];

  return (
    <DataTable<SeoModel>
      columns={columns}
      data={models}
      getRowKey={(model: SeoModel) => model.id}
      emptyMessage="Aucun modèle de référencement disponible."
    />
  );
}
