
import {
  Building2,
  Flag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { SummaryHeader } from "@/components/common/summary-header";
import { WhiteCard } from "@/components/common/white-card";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";
import { InfoBadge } from "@/components/common/info-badge";

import type { RequestDetails } from "../types/requests-details.types";
import { Breadcrumb } from "../../../../components/common/breadcrumb";

interface RequestPageHeaderProps {
  request: RequestDetails;
}

export function RequestPageHeader({
  request,
}: RequestPageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-5">
      {/* FIL D'ARIANE */}
      <Breadcrumb
  items={[
    {
      label: "Demandes à instruire",
      href: "/bcd/requests",
    },
    {
      label: request.name,
    },
  ]}
  className="w-full min-w-0 flex-wrap gap-2 text-sm sm:gap-3"
/>

      {/* RÉSUMÉ DE LA DEMANDE */}
      <WhiteCard className="w-full min-w-0 p-3 sm:p-5 md:p-6">
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-5">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#326B99] text-white sm:size-20">
            <Building2 size={28} className="sm:hidden" />
            <Building2 size={34} className="hidden sm:block" />
          </div>

          <div className="min-w-0">
            <SummaryHeader
              title={request.name}
              description={`${request.requestType} · demandée le ${request.requestedAt} par ${request.requester}, ${request.requesterRole}`}
              className="min-w-0 gap-2"
              titleClassName="break-words text-xl font-bold leading-tight text-[#202A44] sm:text-[28px]"
              descriptionClassName="break-words text-sm leading-relaxed text-[#667085] sm:text-lg"
              icon={null}
            />
          </div>
        </div>

        {/* BADGES */}
        <div className="mt-4 flex w-full min-w-0 flex-wrap items-center gap-2 sm:mt-5">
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
