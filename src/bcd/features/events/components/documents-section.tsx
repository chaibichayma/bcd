
import { FileText, FileType2, Upload } from "lucide-react";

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
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        title="Documents"
        description="Trois PDF au plus, libellé au choix."
        icon={<FileText size={23} />}
        contentClassName="!pb-4 sm:!pb-5"
        footer={
          <div className="w-full min-w-0 max-w-full">
            <AppButton
              variant="outline-blue"
              label={`Ajouter un document (${remainingDocuments} restant${remainingDocuments > 1 ? "s" : ""})`}
              icon={<Upload size={20} />}
              onClick={onAdd}
              disabled={remainingDocuments === 0}
              className="w-fit max-w-full whitespace-normal"
            />
          </div>
        }
        footerClassName="!justify-start !flex-wrap"
      >
        <div className="w-full min-w-0 max-w-full">
          <HistorySection
            history={history}
            showHeader={false}
            onEditItem={handleEdit}
            className="!w-full !min-w-0 !rounded-none !border-0 !p-0 !shadow-none"
          />
        </div>
      </DetailsCard>
    </div>
  );
}
