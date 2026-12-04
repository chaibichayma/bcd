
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
        className="w-full max-w-[650px] rounded-[24px] bg-white p-6 shadow-2xl sm:p-9"
      >
        {/* Header */}
        <div className="mb-3 flex items-center gap-4">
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

        {/* Description */}
        {description && (
          <div className="mb-5 text-lg leading-8 text-[#596579]">
            {description}
          </div>
        )}

        {/* Nom de confirmation */}
        {requireName && (
          <div className="mb-5">
            <label className="mb-2 block text-lg font-semibold text-[#202A44]">
              {nameLabel}
            </label>

            <input
              type="text"
              value={confirmationName}
              onChange={(event) =>
                setConfirmationName(event.target.value)
              }
              placeholder={namePlaceholder}
              className="h-[60px] w-full rounded-lg border border-[#D0D5DD] px-4 text-lg outline-none focus:border-[#303A75]"
            />
          </div>
        )}

        {/* Motif type */}
        {reasonTypeOptions.length > 0 && (
          <div className="mb-5">
            <SelectField
              label={reasonTypeLabel}
              value={reasonType}
              options={reasonTypeOptions}
              onChange={setReasonType}
              placeholder="Sélectionner un motif"
            />
          </div>
        )}

        {/* Message / Motif */}
        {requireReason && (
          <div className="mb-6">
            {useInternalNote || reasonTypeOptions.length > 0 ? (
              <InternalNote
                label={messageLabel}
                value={reason}
                onChange={setReason}
                placeholder={reasonPlaceholder}
                rows={5}
              />
            ) : (
              <>
                <label className="mb-2 block text-lg font-semibold text-[#202A44]">
                  {reasonLabel}
                  <span className="ml-1 text-red-600">*</span>
                </label>

                <textarea
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder={reasonPlaceholder}
                  rows={5}
                  className="w-full resize-y rounded-lg border border-[#D0D5DD] p-4 text-lg outline-none focus:border-[#303A75]"
                />
              </>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <AppButton
            type="button"
            variant="outline-blue"
            label={cancelLabel}
            onClick={handleClose}
            className="h-[61px] min-w-[125px] text-base"
          />

          <AppButton
            type="submit"
            variant={variant === "danger" ? "danger" : "primary"}
            label={confirmLabel}
            icon={icon}
            disabled={!canConfirm}
            className="h-[61px] min-w-[220px] text-base"
          />
        </div>
      </form>
    </div>
  );
}
