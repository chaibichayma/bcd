
import { AlertTriangle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppButton } from "@/components/common/app-button";

interface ErrorStateProps {
  title?: string;
  description: string;
  actionLabel?: string;
  onRetry: () => void;
  className?: string;
}

export function ErrorState({
  title = "Une erreur est survenue",
  description,
  actionLabel = "Réessayer",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-[#F0C5C8] bg-[#FCEBEC] p-6",
        className
      )}
    >
      <div className="flex items-start gap-4">
        {/* Icône */}
        <AlertTriangle
          size={25}
          className="mt-0.5 shrink-0 text-[#A51D32]"
        />

        <div className="min-w-0 flex-1 space-y-4">
          {/* Message */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#7F1D2D]">
              {title}
            </h3>

            <p className="text-base leading-6 text-[#8B2938]">
              {description}
            </p>
          </div>

          {/* Action */}
         <AppButton
  variant="secondary"
  label={actionLabel}
  icon={<RefreshCw size={19} />}
  onClick={onRetry}
  className="h-14 min-w-0 rounded-lg px-6 text-base"
/>
        </div>
      </div>
    </div>
  );
}
