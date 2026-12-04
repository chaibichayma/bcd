
import {
  Bell,
  Building2,
  Flag,
  Languages,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { SummaryHeader } from "@/components/common/summary-header";
import { WhiteCard } from "@/components/common/white-card";
import { StatusBadge } from "@/components/common/status-badge";

import type { RequestDetails } from "../types/requests-details.types";
import { AppButton } from "@/components/common/app-button";
import { InfoBadge } from "@/components/common/info-badge";

interface RequestPageHeaderProps {
  request: RequestDetails;
}

export function RequestPageHeader({
  request,
}: RequestPageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      {/* Fil d'Ariane */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-base">
         <AppButton
  type="button"
  variant="tertiary"
  label="Demandes à instruire"
  onClick={() => navigate("/bcd/requests")}
  className="font-semibold text-[#326B99] hover:text-[#202A44]"
/>

          <span className="text-[#98A2B3]">›</span>

          <span className="font-medium text-[#667085]">
            {request.name}
          </span>
        </div>

      </div>

      {/* Résumé de la demande */}
      <WhiteCard className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <SummaryHeader
  title={
    <div className="flex flex-col gap-2">
      <span className="text-[28px] font-bold leading-tight text-[#202A44]">
        {request.name}
      </span>

      <span className="text-lg font-normal leading-relaxed text-[#667085]">
        {request.requestType} · demandée le {request.requestedAt} par{" "}
        {request.requester}, {request.requesterRole}
      </span>
    </div>
  }
  icon={
    <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-[#326B99] text-white">
      <Building2 size={34} />
    </div>
  }
  className="min-w-0 flex-1 gap-3"
  titleClassName="w-full"
  descriptionClassName="hidden"
/>
        </div>

        <div className="ml-[100px] mt-3 flex flex-wrap items-center gap-2">
          <StatusBadge status={request.status} />

          <InfoBadge
  label={request.category}
  icon={<Building2 size={15} />}
/>

<InfoBadge
  label={request.country}
  icon={<Flag size={15} />}
/>
        </div>
      </WhiteCard>
    </div>
  );
}
