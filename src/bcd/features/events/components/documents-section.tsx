
import { FileText, FileType2, Pencil, Upload } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { AppButton } from "@/components/common/app-button";

export interface EventDocument {
  id: string | number;
  title: string;
  fileName: string;
  size: string;
}

interface DocumentsSectionProps {
  documents: EventDocument[];
  onEdit: (document: EventDocument) => void;
  onAdd: () => void;
  maxDocuments?: number;
}

export function DocumentsSection({
  documents,
  onEdit,
  onAdd,
  maxDocuments = 3,
}: DocumentsSectionProps) {
  const remainingDocuments = Math.max(
    0,
    maxDocuments - documents.length
  );

  const history: HistoryItem[] = documents.map((document) => ({
    id: document.id,
    title: document.title,
    description: `${document.fileName} · ${document.size}`,
    icon: <FileType2 size={20} />,
  }));

  const handleEdit = (item: HistoryItem) => {
    const document = documents.find(
      (doc) => doc.id === item.id
    );

    if (document) {
      onEdit(document);
    }
  };

  return (
    <DetailsCard
      title="Documents"
      description="Trois PDF au plus, libellé au choix."
      icon={<FileText size={23} />}
      contentClassName="!pb-5"
      footer={
        <AppButton
          variant="outline-blue"
          label={`Ajouter un document (${remainingDocuments} restant${remainingDocuments > 1 ? "s" : ""})`}
          icon={<Upload size={20} />}
          onClick={onAdd}
          disabled={remainingDocuments === 0}
        />
      }
      footerClassName="justify-start"
    >
      <HistorySection
        history={history}
        showHeader={false}
        onEditItem={handleEdit}
        className="!rounded-none !border-0 !p-0 !shadow-none"
      />
    </DetailsCard>
  );
}
