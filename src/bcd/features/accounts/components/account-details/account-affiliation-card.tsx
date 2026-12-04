import { Link2, Building2 } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";

import type { Account } from "../../types/accounts.types";

interface AccountAffiliationCardProps {
  account: Account;
}

export function AccountAffiliationCard({
  account,
}: AccountAffiliationCardProps) {
  const isEmailUnconfirmed =
    account.status === "email_unconfirmed";

  const hasAffiliation =
    account.affiliation &&
    account.affiliation !== "Aucune";

  return (
    <WhiteCard>
      <SummaryHeader
        title="Affiliation"
        icon={<Link2 size={25} />}
      />

      {isEmailUnconfirmed && hasAffiliation ? (
        <div className="mt-6 flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#DDE3ED] p-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#414D70]">
              <Building2 size={23} className="text-white" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-lg font-bold text-[#202A44]">
                {account.affiliation}
              </h3>

              <p className="mt-1 truncate text-base text-[#667085]">
                Demande envoyée · en attente de confirmation du compte
              </p>
            </div>
          </div>

          <StatusBadge status="pending" label="En attente" />
        </div>
      ) : (
        <EmptyState
          title="Aucune affiliation"
          description={`${account.name} n’a pas encore demandé à rejoindre une structure. Vous pouvez le rattacher à sa place.`}
          icon={Link2}
          className="mt-6"
        />
      )}
    </WhiteCard>
  );
}