
import { UsersRound, X } from "lucide-react";

import { AppButton } from "@/components/common/app-button";

interface DuplicateActionsProps {
  onNotDuplicate: () => void;
  onMerge: () => void;
}

export function DuplicateActions({
  onNotDuplicate,
  onMerge,
}: DuplicateActionsProps) {
  return (
    <div className="flex flex-col gap-4 border-t border-[#DCE1EA] bg-[#F9FAFC] px-7 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-base text-gray-500">
        Les administrateurs des deux fiches sont prévenus par email.
      </p>

      <div className="flex flex-wrap items-center justify-end gap-3">
       <AppButton
  variant="secondary"
  label="Ce ne sont pas des doublons"
  icon={<X size={19} />}
  onClick={onNotDuplicate}
  className="h-14 min-w-0 rounded-lg px-5 text-base"
/>

        <AppButton
  variant="primary"
  label="Fusionner"
  icon={<UsersRound size={19} />}
  onClick={onMerge}
  className="h-14 rounded-lg px-6 text-base font-bold"
/>
      </div>
    </div>
  );
}
