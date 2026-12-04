
import { ArrowRight, Upload } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { SelectField } from "@/components/common/select-field";
import { FileDropzone } from "@/components/common/file-dropzone";

import {
  accountTypeOptions,
  activationEmailOptions,
} from "../data/import-options.data";

interface ImportFileStepProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  accountType: string;
  activationEmail: string;
  onAccountTypeChange: (value: string) => void;
  onActivationEmailChange: (value: string) => void;
  onDownloadTemplate: () => void;
  onNext: () => void;
}

export function ImportFileStep({
  file,
  onFileChange,
  accountType,
  activationEmail,
  onAccountTypeChange,
  onActivationEmailChange,
  onDownloadTemplate,
  onNext,
}: ImportFileStepProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
      <div className="flex flex-col gap-6 p-7">
        <h2 className="flex items-center gap-3 text-xl font-bold text-[#202A44]">
          <Upload size={23} className="text-[#303A75]" />
          Choisir le fichier
        </h2>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <SelectField
            label="Type de comptes"
            value={accountType}
            options={accountTypeOptions}
            onChange={onAccountTypeChange}
          />

          <SelectField
            label="Email d'activation"
            value={activationEmail}
            options={activationEmailOptions}
            onChange={onActivationEmailChange}
          />
        </div>

        <FileDropzone
          file={file}
          onFileChange={onFileChange}
          onDownloadTemplate={onDownloadTemplate}
        />
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-[#DCE1EA] bg-[#F9FAFC] px-7 py-4 sm:flex-row sm:items-center">
        <p className="text-base text-[#667085]">
          Étape suivante : vérification ligne par ligne
        </p>

        <AppButton
  variant="primary"
  label="Vérifier le fichier"
  rightIcon={<ArrowRight size={19} />}
  disabled={!file}
  onClick={onNext}
  className="h-14 rounded-lg px-6 text-base font-bold"
/>
      </div>
    </section>
  );
}
