
import { Check } from "lucide-react";

import { WhiteCardFixe } from "@/components/common/white-card-fixe";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";

interface EventSaveBarProps {
  onCancel: () => void;
  onSave: () => void;
  isSaving?: boolean;
}

export function EventSaveBar({
  onCancel,
  onSave,
  isSaving = false,
}: EventSaveBarProps) {
  return (
    <div className="sticky bottom-0 z-50 -ml-6 mt-6  px-6 pb-2 pt-2">
      <div className="mx-auto w-full max-w-[1800px]">
        <WhiteCardFixe className="flex min-h-[92px] items-center justify-between gap-5 px-5 py-4 shadow-md">

          {/* Message */}
          <InfoNote
            message="Toutes les modifications sont enregistrées"
            variant="muted"
          />

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-4">
            <AppButton
              variant="tertiary"
              label="Annuler les modifications"
              onClick={onCancel}
              disabled={isSaving}
            />

            <AppButton
              variant="primary"
              label="Enregistrer"
              icon={<Check size={19} />}
              onClick={onSave}
              isLoading={isSaving}
              disabled={isSaving}
            />
          </div>

        </WhiteCardFixe>
      </div>
    </div>
  );
}
