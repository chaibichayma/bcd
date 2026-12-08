import { List, Send } from "lucide-react";

import { HistorySection } from "@/components/common/history-section";

import type { HistoryItem } from "@/components/common/history-section";
import type { SendHistoryItem } from "../types/send-history.types";

interface SendHistorySectionProps {
  history: SendHistoryItem[];
  className?: string;
}

export function SendHistorySection({
  history,
  className,
}: SendHistorySectionProps) {
  const formattedHistory: HistoryItem[] = history.map((item) => ({
    ...item,
    icon: <Send size={19} />,
  }));

  return (
    <HistorySection
      history={formattedHistory}
      title="Historique des envois"
      icon={<List size={23} />}
      emptyMessage="Aucun envoi effectué pour le moment."
      className={className}
    />
  );
}