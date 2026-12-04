
import {
  List,
  ChevronRight,
  Ticket,
  CircleCheck,
  UserRound,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";

import type { Account } from "../../types/accounts.types";

interface AccountActionsCardProps {
  account: Account;
  onViewJournal?: () => void;
}

const accountActivities = [
  {
    id: 1,
    title: "Demande d’inscription au Forum Agroalimentaire Méditerranée",
    date: "30 oct. 2026, 11 h 02",
    icon: Ticket,
  },
  {
    id: 2,
    title: "Email confirmé",
    date: "28 oct. 2026, 14 h 26",
    icon: CircleCheck,
  },
  {
    id: 3,
    title: "Compte créé depuis le formulaire d’inscription",
    date: "28 oct. 2026, 14 h 11",
    icon: UserRound,
  },
];

export function AccountActionsCard({
  account,
  onViewJournal,
}: AccountActionsCardProps) {
  return (
    <WhiteCard className="p-7">
      <div className="flex flex-nowrap items-center justify-between gap-4">
  <div className="min-w-0 flex-1 [&_h2]:whitespace-nowrap">
    <SummaryHeader
      title="Actions sensibles"
      icon={<List size={25} />}
    />
  </div>

  <AppButton
    variant="tertiary"
    label="Tout le journal"
    rightIcon={<ChevronRight size={19} />}
    onClick={onViewJournal}
    className="h-auto min-w-0 shrink-0 whitespace-nowrap p-0 text-base"
  />
</div>

      <div className="mt-6">
        {accountActivities.map((activity, index) => {
          const ActivityIcon = activity.icon;

          return (
            <div
              key={activity.id}
              className={`flex items-center gap-4 py-4 ${
                index !== accountActivities.length - 1
                  ? "border-b border-[#E1E5EB]"
                  : ""
              }`}
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E8ECF4]">
                <ActivityIcon
                  size={19}
                  className="text-[#303A75]"
                />
              </div>

              <div className="min-w-0">
                <p className="text-base font-bold leading-6 text-[#202A44]">
                  {activity.title}
                </p>

                <p className="mt-0.5 text-base text-[#667085]">
                  {activity.date}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </WhiteCard>
  );
}
