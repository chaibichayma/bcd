import { Pencil, ShieldCheck, UserRound, MapPin } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";
import { InfoBadge } from "@/components/common/info-badge";

import type { Account } from "../../types/accounts.types";

interface AccountDetailsHeaderProps {
  account: Account;
  onEdit?: () => void;
  onActAs?: () => void;
}

export function AccountDetailsHeader({
  account,
  onEdit,
  onActAs,
}: AccountDetailsHeaderProps) {
  const initials =
    account.initials ||
    account.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <WhiteCard className="p-6">
      <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
        <div className="flex min-w-0 items-center gap-5">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-[#E8ECF4] text-2xl font-bold text-[#303A75]">
            {initials}
          </div>

          <div className="min-w-0">
            <h1 className="text-3xl font-bold text-[#202A44]">
              {account.name}
            </h1>

            <p className="mt-2 text-lg text-[#667085]">
              Profil {account.type.toLowerCase()} · inscrit le{" "}
              {account.registeredAt}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={account.status} />

              <InfoBadge
                label={account.type}
                icon={<UserRound size={17} />}
              />

              <InfoBadge
                label={account.country}
                icon={<MapPin size={17} />}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <AppButton
            variant="outline-blue"
            label="Modifier le profil"
            icon={<Pencil size={19} />}
            onClick={onEdit}
            className="h-14 min-w-0 px-6 text-base"
          />

          <AppButton
            variant="outline-blue"
            label="Agir en tant que"
            icon={<ShieldCheck size={19} />}
            onClick={onActAs}
            className="h-14 min-w-0 px-6 text-base"
          />
        </div>
      </div>
    </WhiteCard>
  );
}