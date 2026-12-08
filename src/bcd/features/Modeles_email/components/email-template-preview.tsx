
import { Eye } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";

import type { EmailTemplate } from "../types/email-templates.types";

interface EmailTemplatePreviewProps {
  template: EmailTemplate;
}

export function EmailTemplatePreview({
  template,
}: EmailTemplatePreviewProps) {
  return (
    <WhiteCard className="w-full">
      <SummaryHeader
        title="Aperçu avec un exemple"
        icon={<Eye size={23} />}
        className="mb-5"
      />

      <div className="rounded-xl border border-[#DDE3ED] bg-white p-6">
        <img
          src="/images/bcd-logo.png"
          alt="BCD"
          className="mb-5 h-10 w-auto object-contain"
        />

        <div className="mb-5 border-t border-[#DDE3ED]" />

        <h3 className="mb-4 text-lg font-bold text-[#202A44]">
          {template.previewTitle}
        </h3>

        <p className="mb-4 text-lg text-[#596579]">
          {template.previewGreeting}
        </p>

        <p className="whitespace-pre-line text-lg leading-relaxed text-[#596579]">
          {template.previewDescription}
        </p>

        {template.previewSecondaryText && (
          <p className="mt-4 text-lg text-[#596579]">
            {template.previewSecondaryText}
          </p>
        )}

        <button
          type="button"
          className="mt-4 rounded-lg bg-[#303A75] px-5 py-3 text-lg font-semibold text-white"
        >
          {template.buttonLabel}
        </button>

        <p className="mt-5 text-base leading-relaxed text-[#667085]">
          Vous recevez cet email parce que vous participez à un événement sur BCD.
          Gérer mes notifications.
        </p>
      </div>
    </WhiteCard>
  );
}
