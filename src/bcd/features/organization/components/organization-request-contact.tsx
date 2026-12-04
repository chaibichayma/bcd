
import { Mail, Phone } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";

interface OrganizationRequestContactProps {
  email?: string;
  phone?: string;
}

export function OrganizationRequestContact({
  email,
  phone,
}: OrganizationRequestContactProps) {
  return (
    <WhiteCard className="!p-7">
      <SummaryHeader
        title="Reprendre contact"
        icon={<Phone size={25} />}
        className="mb-6"
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <div className="flex flex-col">
        {/* Email */}
        {email && (
          <div className="flex items-center gap-4 border-b border-[#DDE3ED] py-4 first:pt-0">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E8EDF5] text-[#303A75]">
              <Mail size={20} />
            </div>

            <div className="min-w-0">
              <p className="break-all text-lg font-bold text-[#202A44]">
                {email}
              </p>
              <p className="text-base text-[#667085]">
                Email
              </p>
            </div>
          </div>
        )}

        {/* Téléphone */}
        {phone && (
          <div className="flex items-center gap-4 py-4 last:pb-0">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E8EDF5] text-[#303A75]">
              <Phone size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-lg font-bold text-[#202A44]">
                {phone}
              </p>
              <p className="text-base text-[#667085]">
                Téléphone
              </p>
            </div>
          </div>
        )}

        {!email && !phone && (
          <p className="py-4 text-base text-[#667085]">
            Aucune coordonnée disponible.
          </p>
        )}
      </div>
    </WhiteCard>
  );
}
