
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
  Upload,
  Plus,
  FileSpreadsheet,
  FileImage,
  FileText,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { AppButton } from "./app-button";

interface FileDropzoneProps {
  files?: File[];
  onFilesChange: (files: File[]) => void;
  title?: string;
  description?: string;
  accept?: string;
  className?: string;
  disabled?: boolean;
}

export function FileDropzone({
  files = [],
  onFilesChange,
  title = "Glissez vos fichiers ici",
  description = "Images JPG, PNG ou WebP jusqu’à 10 Mo ; PDF jusqu’à 20 Mo.",
  accept = ".jpg,.jpeg,.png,.webp,.pdf",
  className,
  disabled = false,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFiles = (selectedFiles: File[]) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    selectedFiles.forEach((file) => {
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf";

      if (!isImage && !isPdf) {
        errors.push(`${file.name} : format non accepté.`);
        return;
      }

      const maxSize = isImage ? 10 : 20;

      if (file.size > maxSize * 1024 * 1024) {
        errors.push(`${file.name} : taille maximale ${maxSize} Mo.`);
        return;
      }

      validFiles.push(file);
    });

    if (validFiles.length > 0) {
      onFilesChange([...files, ...validFiles]);
    }

    setError(errors.join(" "));
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    if (selectedFiles.length > 0) {
      validateFiles(selectedFiles);
    }

    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    const droppedFiles = Array.from(event.dataTransfer.files);

    if (droppedFiles.length > 0) {
      validateFiles(droppedFiles);
    }
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, fileIndex) => fileIndex !== index));
    setError("");
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) {
      return <FileImage size={25} className="text-[#303A75]" />;
    }

    if (file.type === "application/pdf") {
      return <FileText size={25} className="text-[#303A75]" />;
    }

    return <FileSpreadsheet size={25} className="text-[#303A75]" />;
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
        multiple
        accept={accept}
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />

      <Upload size={27} className="mb-5 text-[#303A75]" />

      <h3 className="text-lg font-bold text-[#202A44]">
        {title}
      </h3>

      <p className="mt-5 text-base leading-relaxed text-[#596579]">
        {description}
      </p>

      <div className="mt-5">
        <AppButton
          variant="secondary"
          label="Choisir des fichiers"
          icon={<Plus size={21} />}
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="h-14 rounded-lg px-6 text-base"
        />
      </div>

      {files.length > 0 && (
        <div className="mt-5 space-y-3">
          <p className="text-base font-semibold text-[#202A44]">
            {files.length} fichier(s) sélectionné(s)
          </p>

          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#DDE3ED] bg-white p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                {getFileIcon(file)}

                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#202A44]">
                    {file.name}
                  </p>

                  <p className="text-sm text-[#667085]">
                    {(file.size / 1024 / 1024).toFixed(2)} Mo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => removeFile(index)}
                disabled={disabled}
                aria-label={`Retirer ${file.name}`}
                className="shrink-0 rounded-lg p-2 text-[#667085] hover:bg-red-50 hover:text-red-600"
              >
                <X size={19} />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="mt-4 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
