
import type { ReactNode } from "react";
import { WhiteCard } from "@/components/common/white-card";
import { AUTH_CONFIG } from "../data/auth.data";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <WhiteCard className="w-full rounded-xl border border-[#E4E7EC] p-8 shadow-sm">
      <div className="mb-6 flex flex-col items-center text-center">
        <img
          src={AUTH_CONFIG.logo}
          alt="Logo UTSS"
          className="mb-3 size-[80px] object-contain"
        />

        <p className="mb-5 text-[15px] font-bold text-[#98A2B3]">
          {AUTH_CONFIG.organization}
        </p>

        <h2 className="text-2xl font-bold text-[#202A25]">
          {title}
        </h2>

        <p className="mt-1 text-lg font-semibold text-[#667085]">
          {description}
        </p>
      </div>

      {children}
    </WhiteCard>
  );
}
