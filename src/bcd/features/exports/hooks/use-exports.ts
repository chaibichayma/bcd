
import { useMemo, useState } from "react";
import { initialExports } from "../data/exports.data";
import type {
  ExportFormat,
  ExportRecord,
} from "../types/exports.types";

export function useExports() {
  const [dataType, setDataType] = useState("participants");
  const [format, setFormat] = useState<ExportFormat>("csv");
  const [includePrivateFields, setIncludePrivateFields] =
    useState(false);
  const [exports, setExports] =
    useState<ExportRecord[]>(initialExports);
  const [isPreparing, setIsPreparing] = useState(false);

  const filteredCount = useMemo(() => {
    const counts: Record<string, number> = {
      participants: 312,
      accounts: 312,
      structures: 526,
      activity: 5412,
    };

    return counts[dataType] ?? 0;
  }, [dataType]);

  const handlePrepareExport = () => {
    setIsPreparing(true);

    const newExport: ExportRecord = {
      id: Date.now(),
      name:
        dataType === "participants"
          ? "Participants d’un événement"
          : dataType === "accounts"
            ? "Comptes"
            : dataType === "structures"
              ? "Structures"
              : "Journal d’activité",
      details: `${format.toUpperCase()} · ${
        includePrivateFields
          ? "avec champs privés"
          : "sans champs privés"
      }`,
      rows: filteredCount,
      createdBy: "Vous",
      status: "processing",
      format: format.toUpperCase(),
    };

    setExports((previous) => [newExport, ...previous]);
    setIsPreparing(false);
  };

  const handleDownload = (item: ExportRecord) => {
    // À remplacer par l'appel API de téléchargement.
    console.log("Télécharger l'export :", item.id);
  };

  return {
    dataType,
    setDataType,
    format,
    setFormat,
    includePrivateFields,
    setIncludePrivateFields,
    exports,
    filteredCount,
    isPreparing,
    handlePrepareExport,
    handleDownload,
  };
}
