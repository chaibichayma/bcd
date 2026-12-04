
import { useRef, useState } from "react";
import {
  Upload,
  Plus,
  Download,
  FileSpreadsheet,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppButton } from "./app-button";

interface FileDropzoneProps {
  file?: File | null;
  onFileChange: (file: File | null) => void;
  onDownloadTemplate?: () => void;
  title?: string;
  description?: string;
  accept?: string;
  maxSizeMB?: number;
  className?: string;
  disabled?: boolean;
}

export function FileDropzone({
  file,
  onFileChange,
  onDownloadTemplate,
  title = "Déposez votre fichier CSV ou Excel",
  description = "1 000 lignes au plus. Utilisez le modèle : une ligne par compte, colonnes en français.",
  accept = ".csv,.xlsx,.xls",
  maxSizeMB = 10,
  className,
  disabled = false,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFile = (selectedFile: File) => {
    const allowedExtensions = accept
      .split(",")
      .map((extension) => extension.trim().toLowerCase());

    const extension = `.${selectedFile.name.split(".").pop()?.toLowerCase()}`;

    if (!allowedExtensions.includes(extension)) {
      setError("Format de fichier non accepté.");
      return;
    }

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`Le fichier ne doit pas dépasser ${maxSizeMB} Mo.`);
      return;
    }

    setError("");
    onFileChange(selectedFile);
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      validateFile(selectedFile);
    }

    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    const selectedFile = event.dataTransfer.files?.[0];

    if (selectedFile) {
      validateFile(selectedFile);
    }
  };

  const removeFile = () => {
    onFileChange(null);
    setError("");
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "rounded-2xl border border-dashed p-6 transition-colors",
        isDragging
          ? "border-[#303A75] bg-[#EEF0FA]"
          : "border-[#C9CFDA] bg-[#F9FAFC]",
        disabled && "cursor-not-allowed opacity-60",
        className
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />

      {file ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <FileSpreadsheet
              size={28}
              className="shrink-0 text-[#303A75]"
            />

            <div className="min-w-0">
              <p className="truncate font-bold text-[#202A44]">
                {file.name}
              </p>
              <p className="text-sm text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} Mo
              </p>
            </div>
          </div>

         <AppButton
  variant="outline-blue"
  label="Retirer"
  onClick={removeFile}
  disabled={disabled}
/>
        </div>
      ) : (
        <>
          <Upload size={27} className="mb-5 text-[#303A75]" />

          <h3 className="text-lg font-bold text-[#202A44]">
            {title}
          </h3>

          <p className="mt-5 text-base leading-relaxed text-[#596579]">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <AppButton
  variant="secondary"
  label="Choisir un fichier"
  icon={<Plus size={21} />}
  onClick={() => inputRef.current?.click()}
  disabled={disabled}
  className="h-14 min-w-0 rounded-lg px-6 text-base"
/>

            {onDownloadTemplate && (
              <AppButton
  variant="tertiary"
  label="Télécharger le modèle"
  icon={<Download size={21} />}
  onClick={onDownloadTemplate}
  disabled={disabled}
  className="h-12 px-2 text-base font-bold"
/>
            )}
          </div>
        </>
      )}

      {error && (
        <p className="mt-4 text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
