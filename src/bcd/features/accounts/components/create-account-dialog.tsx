
import { X } from "lucide-react";
import { AppButton } from "@/components/common/app-button";

interface CreateAccountDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateAccountDialog({
  open,
  onClose,
}: CreateAccountDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-account-title"
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="create-account-title"
            className="text-2xl font-bold text-gray-900"
          >
            Créer un compte
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-4 text-base font-medium text-gray-600">
          Le formulaire de création de compte sera intégré ici.
        </p>

        <div className="mt-6 flex justify-end">
          <AppButton variant="outline" onClick={onClose}>
            Fermer
          </AppButton>
        </div>
      </div>
    </div>
  );
}
