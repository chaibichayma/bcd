
import { History } from "lucide-react";

import { HistorySection } from "@/components/common/history-section";

import type { RequestHistory } from "../types/requests-details.types";

interface RequestHistoryProps {
  history: RequestHistory[];
}

export function RequestHistorySection({
  history,
}: RequestHistoryProps) {
  return (
    <div className="w-full min-w-0">
      <HistorySection
        history={history}
        title="Historique des décisions"
        icon={<History size={23} />}
        emptyMessage="Aucune décision enregistrée pour cette demande."
      />
    </div>
  );
}
