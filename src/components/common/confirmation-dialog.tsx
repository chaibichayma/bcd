
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { AppButton } from "@/components/common/app-button";
import { InternalNote } from "@/components/common/internal-note";
import {
  SelectField,
  type SelectOption,
} from "@/components/common/select-field";

interface ConfirmationDialogProps {
  open: boolean;
  children?: ReactNode;
  onClose: () => void;
  onConfirm: (data: {
    reason: string;
    confirmationName: string;
    reasonType?: string;
  }) => void;

  title: string;
  description?: ReactNode;
  icon?: ReactNode;

  confirmLabel: string;
  cancelLabel?: string;

  variant?: "primary" | "danger";

  requireName?: boolean;
  nameLabel?: string;
  namePlaceholder?: string;
  expectedName?: string;

  requireReason?: boolean;
  reasonLabel?: string;
  reasonPlaceholder?: string;

  reasonTypeOptions?: SelectOption[];
  reasonTypeLabel?: string;
  messageLabel?: string;

  useInternalNote?: boolean;
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  children,
  title,
  description,
  icon,
  confirmLabel,
  cancelLabel = "Annuler",
  variant = "danger",
  requireName = false,
  nameLabel = "Nom du compte",
  namePlaceholder = "",
  expectedName = "",
  requireReason = false,
  reasonLabel = "Motif",
  reasonPlaceholder = "Saisir un motif...",
  reasonTypeOptions = [],
  reasonTypeLabel = "Motif type",
  messageLabel = "Message au demandeur",
  useInternalNote = false,
}: ConfirmationDialogProps) {
  const [confirmationName, setConfirmationName] = useState("");
  const [reason, setReason] = useState("");
  const [reasonType, setReasonType] = useState("");

  if (!open) return null;

  const isNameValid =
    !requireName ||
    confirmationName.trim() === expectedName.trim();

  const isReasonValid =
    !requireReason || reason.trim().length > 0;

  const isReasonTypeValid =
    reasonTypeOptions.length === 0 || reasonType.trim().length > 0;

  const canConfirm =
    isNameValid && isReasonValid && isReasonTypeValid;

  const handleClose = () => {
    setConfirmationName("");
    setReason("");
    setReasonType("");
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canConfirm) return;

    onConfirm({
      reason: reason.trim(),
      confirmationName: confirmationName.trim(),
      reasonType: reasonType.trim(),
    });

    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#202A44]/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <form
  role="dialog"
  aria-modal="true"
  aria-labelledby="confirmation-dialog-title"
  onSubmit={handleSubmit}
  className="flex max-h-[98vh] w-full max-w-[620px] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
>
  {/* HEADER FIXE */}
  <div className="shrink-0 px-5 pt-5 sm:px-7 sm:pt-7">
    <div className="flex items-center gap-4">
      {icon && (
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF5DF] text-[#946200]">
          {icon}
        </div>
      )}

      <h2
        id="confirmation-dialog-title"
        className="text-2xl font-bold leading-tight text-[#202A44]"
      >
        {title}
      </h2>
    </div>

    {description && (
      <div className="mt-4 text-lg leading-8 text-[#596579]">
        {description}
      </div>
    )}
  </div>

  {/* CONTENU AVEC SCROLL INTÉRIEUR */}
  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
    {children}

    {!children && requireName && (
      <div className="mb-5">
        {/* Garde ici ton champ Nom de confirmation */}
      </div>
    )}

    {/* Garde ici ton bloc Motif type */}

    {/* Garde ici ton bloc Message / Motif */}
  </div>

  {/* FOOTER FIXE */}
  <div className="flex shrink-0 flex-wrap justify-end gap-3 border-t border-[#DDE3ED] bg-white px-5 py-4 sm:px-7">
    <AppButton
      type="button"
      variant="outline-blue"
      label={cancelLabel}
      onClick={handleClose}
      className="h-12 min-w-[115px] text-base"
    />

    <AppButton
      type="submit"
      variant={variant === "danger" ? "danger" : "primary"}
      label={confirmLabel}
      icon={icon}
      disabled={!canConfirm}
      className="h-12 min-w-[200px] text-base"
    />
  </div>
</form>
    </div>
  );
}
