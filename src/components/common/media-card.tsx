
import { FileText, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

export type MediaCardType = "image" | "pdf" | "logo";

interface MediaCardProps {
  id: string | number;
  name: string;
  type: MediaCardType;
  dimensions?: string;
  size?: string;
  category?: string;
  image?: string;
  selected?: boolean;
  onClick?: (id: string | number) => void;
  className?: string;
}

export function MediaCard({
  id,
  name,
  type,
  dimensions,
  size,
  category,
  image,
  selected = false,
  onClick,
  className,
}: MediaCardProps) {
  const handleClick = () => {
    onClick?.(id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={selected}
      className={cn(
        "group w-full min-w-0 overflow-hidden rounded-2xl border bg-white p-2.5 text-left transition-all",
        selected
          ? "border-[#303A75] ring-2 ring-[#303A75]/20"
          : "border-[#DDE3ED] hover:border-[#303A75]/50",
        className
      )}
    >
      {/* Aperçu */}
      <div className="flex h-[158px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F2F4FA]">
        {type === "image" && image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : type === "logo" && image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-contain p-5"
          />
        ) : type === "logo" ? (
          <div className="flex size-24 items-center justify-center rounded-2xl bg-[#303A75] text-white">
            <Landmark size={48} strokeWidth={1.8} />
          </div>
        ) : (
          <FileText
            size={43}
            strokeWidth={1.8}
            className="text-[#303A75]"
          />
        )}
      </div>

      {/* Informations */}
      <div className="min-w-0 space-y-1.5 px-0.5 pb-1 pt-3">
        <p
          className="truncate text-lg font-bold text-[#202A44]"
          title={name}
        >
          {name}
        </p>

        <p className="truncate text-base text-[#667085]">
          {type === "pdf" ? "PDF" : type === "logo" ? "Logo" : "Image"}
          {dimensions && ` · ${dimensions}`}
          {size && ` · ${size}`}
        </p>

        {category && (
          <p className="truncate text-base font-medium text-[#475467]">
            {category}
          </p>
        )}
      </div>
    </button>
  );
}
