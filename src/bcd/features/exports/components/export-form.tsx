
import { Download, Filter } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { SelectField } from "@/components/common/select-field";
import { InfoAlert } from "@/components/common/info-alert";
import { ToggleField } from "@/components/common/toggle-field";
import { AppButton } from "@/components/common/app-button";

import {
  exportDataOptions,
  exportFormatOptions,
} from "../data/exports.data";

import type { ExportFormat } from "../types/exports.types";

interface ExportFormProps {
  dataType: string;
  onDataTypeChange: (value: string) => void;

  format: ExportFormat;
  onFormatChange: (value: ExportFormat) => void;

  includePrivateFields: boolean;
  onPrivateFieldsChange: (value: boolean) => void;

  filteredCount: number;
  isPreparing: boolean;
  onPrepare: () => void;
}

export function ExportForm({
  dataType,
  onDataTypeChange,
  format,
  onFormatChange,
  includePrivateFields,
  onPrivateFieldsChange,
  filteredCount,
  isPreparing,
  onPrepare,
}: ExportFormProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="space-y-6 p-7">
        <SummaryHeader
          title="Nouvel export"
          icon={<Download className="h-6 w-6 text-[#303A75]" />}
        />

        {/* Choix des données et du format */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <SelectField
            label="Données"
            value={dataType}
            options={exportDataOptions}
            onChange={onDataTypeChange}
          />

          <SelectField
            label="Format"
            value={format}
            options={exportFormatOptions}
            onChange={(value) => onFormatChange(value as ExportFormat)}
          />
        </div>

        {/* Informations sur les filtres */}
        <InfoAlert
          variant="info"
          icon={<Filter className="h-5 w-5" />}
        >
          Filtres repris de l’écran Comptes :{" "}
          <strong>
            inscription dans les 30 derniers jours
          </strong>
          {" · "}
          {filteredCount.toLocaleString("fr-FR")} lignes
        </InfoAlert>

        {/* Inclusion des champs privés */}
        <ToggleField
          title="Inclure les champs privés"
          description="Email, téléphone, tranche d’âge. L’export est alors inscrit au journal comme accès à des données personnelles."
          value={includePrivateFields}
          onChange={onPrivateFieldsChange}
        />
      </div>

      {/* Action */}
      <div className="border-t border-gray-200 bg-[#F8F9FC] px-7 py-4">
  <AppButton
  variant="primary"
  label="Préparer l’export"
  icon={<Download className="h-5 w-5" />}
  isLoading={isPreparing}
  onClick={onPrepare}
  className="h-[62px] min-w-[245px] rounded-lg px-7 text-[20px] font-bold"
/>
</div>
    </section>
  );
}
