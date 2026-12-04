
import { Landmark, ArrowUpRight, Waves } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SelectableListItem } from "@/components/common/selectable-list-item";

import type {
  OrganizationRequest,
  OrganizationRequestIcon,
} from "../types/organization-request.types";

interface OrganizationRequestListProps {
  requests: OrganizationRequest[];
  selectedId: number | null;
  onSelect: (request: OrganizationRequest) => void;
}

const requestIcons: Record<OrganizationRequestIcon, typeof Landmark> = {
  landmark: Landmark,
  network: ArrowUpRight,
  waves: Waves,
};

export function OrganizationRequestList({
  requests,
  selectedId,
  onSelect,
}: OrganizationRequestListProps) {
  return (
    <WhiteCard className="!p-3">
      <div className="flex flex-col gap-1">
        {requests.map((request) => {
          const Icon = requestIcons[request.icon];

          const statusConfig = {
            pending: {
              status: "pending" as const,
              label: "À instruire",
            },
            converted: {
              status: "decided" as const,
              label: "Convertie en événement",
            },
            closed: {
              status: "neutral" as const,
              label: "Clôturée · hors périmètre",
            },
          };

          const badge = statusConfig[request.status];

          return (
            <SelectableListItem
              key={request.id}
              title={request.title}
              description={request.organization}
              icon={<Icon size={23} />}
              status={badge.status}
              statusLabel={badge.label}
              selected={selectedId === request.id}
              onClick={() => onSelect(request)}
            />
          );
        })}

        {requests.length === 0 && (
          <p className="px-4 py-8 text-center text-base text-[#667085]">
            Aucune demande disponible.
          </p>
        )}
      </div>
    </WhiteCard>
  );
}
