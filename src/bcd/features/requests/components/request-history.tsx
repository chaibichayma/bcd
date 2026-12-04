
import {
  Check,
  History,
  List,
  MessageSquare,
  X,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";


import type { RequestHistory } from "../types/requests-details.types";

interface RequestHistoryProps {
  history: RequestHistory[];
}

export function RequestHistorySection({
  history,
}: RequestHistoryProps) {
  return (
    <WhiteCard>
      <SummaryHeader
  title="Historique des décisions"
  icon={<List size={23} />}
  className="mb-6"
  titleClassName="text-2xl font-bold text-[#202A44]"
/>

      <div className="space-y-4">
        {history.map((item, index) => {
          const HistoryIcon =
            item.type === "message"
              ? MessageSquare
              : item.type === "refused"
              ? X
              : Check;

          return (
            <div key={item.id}>
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
                  <HistoryIcon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-lg font-bold text-[#202A44]">
                    {item.title}
                  </p>

                  <p className="text-base text-[#667085]">
                    {item.date} · {item.author}
                  </p>
                </div>
              </div>

              {index !== history.length - 1 && (
                <div className="ml-[22px] mt-4 h-px bg-[#DCE1EA]" />
              )}
            </div>
          );
        })}
      </div>
    </WhiteCard>
  );
}
