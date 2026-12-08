
import { useRef, useState } from "react";
import { LayoutGrid, Upload } from "lucide-react";
import { InfoNote } from "@/components/common/info-note";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ImageInfoAction } from "@/components/common/image-info-action";
import { AppButton } from "../../../../components/common/app-button";

interface NewsMainImageFormProps {
  image?: string;
  onImageChange: (file: File) => void;
  imageAlt?: string;
  className?: string;
}

const DEFAULT_IMAGE = "/media/images/banniere-forum-2026.jpeg";

export function NewsMainImageForm({
  image = DEFAULT_IMAGE,
  onImageChange,
  imageAlt = "Salle de rendez-vous à Valence",
  className,
}: NewsMainImageFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(image);

  const handleImageChange = (file?: File) => {
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith("image/")) {
      return;
    }

    // Libérer l'ancienne URL temporaire
    if (preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);
    onImageChange(file);

    // Permettre de sélectionner à nouveau le même fichier
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <WhiteCard
      className={`overflow-hidden !p-0 ${className ?? ""}`}
    >
      <div className="space-y-5 p-7">
        {/* Header */}
        <SummaryHeader
          title="Image principale"
          icon={<LayoutGrid size={24} />}
        />

        {/* Image and description */}
        <div className="space-y-3">
          <div className="h-[120px] w-full overflow-hidden rounded-xl bg-[#F2F4F7]">
            <img
              src={preview}
              alt={imageAlt}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = DEFAULT_IMAGE;
              }}
            />
          </div>

          <InfoNote
  message={`Texte alternatif : ${imageAlt}`}
  variant="muted"
/>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#DDE3ED] bg-[#F8F9FC] px-7 py-4">
  <AppButton
    variant="outline-blue"
    label="Remplacer"
    icon={<Upload size={20} />}
    onClick={() => fileInputRef.current?.click()}
    className="h-[56px] px-5 text-lg"
  />
</div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleImageChange(e.target.files?.[0])}
      />
    </WhiteCard>
  );
}
