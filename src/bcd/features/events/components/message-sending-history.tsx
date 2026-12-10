
import { List, Send } from "lucide-react";

import {
  HistorySection,
  type HistoryItem,
} from "@/components/common/history-section";

const sendingHistory: HistoryItem[] = [
  {
    id: 1,
    title: "Rappel : date limite d’inscription le 7 novembre",
    description:
      "Inscription en attente · 12 · 31 oct., 10 h 00 · Carlos Santanna",
    type: "message",
    icon: <Send size={19} />,
  },
  {
    id: 2,
    title: "Programme et informations pratiques",
    description:
      "Tous les inscrits · 171 · 20 oct., 9 h 30 · Carlos Santanna",
    type: "message",
    icon: <Send size={19} />,
  },
];

interface MessageSendingHistoryProps {
  history?: HistoryItem[];
}

export function MessageSendingHistory({
  history = sendingHistory,
}: MessageSendingHistoryProps) {
  return (
    <div className="w-full min-w-0 max-w-full">
      <HistorySection
        history={history}
        title="Historique des envois"
        icon={<List size={23} />}
        emptyMessage="Aucun message envoyé pour le moment."
        className="w-full min-w-0 max-w-full"
      />
    </div>
  );
}
