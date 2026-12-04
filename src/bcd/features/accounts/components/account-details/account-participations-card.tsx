import { Handshake } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";

import type { Account } from "../../types/accounts.types";

interface AccountParticipationsCardProps {
  account: Account;
}

export function AccountParticipationsCard({
  account,
}: AccountParticipationsCardProps) {
  const hasParticipation =
    account.status === "active" ||
    account.status === "suspended";

  return (
    <WhiteCard className="border-[#E8D8D8]">
      <SummaryHeader
        title="Participations"
        icon={<Handshake size={25} />}
        titleClassName="text-[#202A44]"
      />

      {hasParticipation ? (
        <div className="mt-6 flex min-w-0 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8ECF4]">
              <Handshake size={21} className="text-[#303A75]" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold text-[#202A44]">
                Forum Agroalimentaire Méditerranée
              </h3>

              <p className="mt-1 text-base text-[#667085]">
                Inscription demandée le 30 octobre · préférence : les deux
              </p>
            </div>
          </div>

          <StatusBadge status="pending" label="À valider" />
        </div>
      ) : (
        <EmptyState
          title="Aucune participation"
          description="Ce compte n’est inscrit à aucun événement de réseautage."
          icon={Handshake}
          className="mt-6"
        />
      )}
    </WhiteCard>
  );
}