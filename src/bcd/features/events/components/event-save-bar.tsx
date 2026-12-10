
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
    <div className="sticky bottom-0 z-50 mt-6 w-full min-w-0 max-w-full px-2 pb-2 pt-2 sm:px-4 md:px-0">
      <div className="mx-auto w-full min-w-0 max-w-[1800px]">
        <WhiteCardFixe className="flex min-h-[92px] w-full min-w-0 flex-col items-stretch justify-between gap-3 px-3 py-3 shadow-md sm:gap-4 sm:px-5 sm:py-4 md:flex-row md:items-center">

          {/* Message */}
          <div className="w-full min-w-0">
            <InfoNote
              message="Toutes les modifications sont enregistrées"
              variant="muted"
            />
          </div>

          {/* Actions */}
          <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3 md:w-auto md:shrink-0">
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
