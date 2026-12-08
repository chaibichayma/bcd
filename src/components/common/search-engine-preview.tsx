
import { cn } from "@/lib/utils";

interface SearchEnginePreviewProps {
  breadcrumb: string;
  title: string;
  description: string;
  className?: string;
}

export function SearchEnginePreview({
  breadcrumb,
  title,
  description,
  className,
}: SearchEnginePreviewProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="text-lg font-semibold text-[#202A44]">
        Aperçu dans un moteur de recherche
      </h3>

      <div className="max-w-[780px] rounded-xl border border-[#DCE1EA] bg-white px-5 py-4">
        <p className="mb-2 text-base text-[#52765C]">
          {breadcrumb}
        </p>

        <p className="mb-1 text-xl font-medium leading-snug text-[#30258C]">
          {title}
        </p>

        <p className="text-lg leading-relaxed text-[#596579]">
          {description}
        </p>
      </div>
    </div>
  );
}
