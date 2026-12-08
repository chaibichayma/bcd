
import { Globe } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ProfileField } from "@/components/common/profile-field";

export function SeoSiteRobotsCard() {
  return (
    <WhiteCard className="w-full">
      <div className="space-y-6">
        <SummaryHeader
          title="Plan du site et robots"
          icon={<Globe size={23} className="text-[#303A75]" />}
          titleClassName="text-2xl font-bold text-[#202A44]"
        />

        <div className="pt-1">
          <ProfileField
            label="Plan du site"
            value="bcd.exemple/sitemap.xml · 4 912 adresses · régénéré chaque nuit"
            visibility="public"
            showVisibility={false}
            className="md:grid-cols-[0.8fr_1.2fr] items-start"
          />

          <ProfileField
            label="Langues"
            value="Versions FR et EN déclarées l’une à l’autre"
            visibility="public"
            showVisibility={false}
            className="md:grid-cols-[0.8fr_1.2fr] items-start"
          />

          <ProfileField
            label="Image de partage par défaut"
            value="Visuel BCD 1 200 × 630"
            visibility="public"
            showVisibility={false}
            className="md:grid-cols-[0.8fr_1.2fr] items-start"
          />

          <ProfileField
            label="Exclus"
            value="Espace privé, administration, pages d’erreur"
            visibility="public"
            showVisibility={false}
            className="md:grid-cols-[0.8fr_1.2fr] items-start"
          />
        </div>
      </div>
    </WhiteCard>
  );
}
