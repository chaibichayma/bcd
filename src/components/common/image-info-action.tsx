
import type { ReactNode } from "react";

import {
  AppButton,
  type AppButtonVariant,
} from "@/components/common/app-button";

interface ImageInfoActionProps {
  image: string;
  imageAlt?: string;
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick?: () => void;
  buttonIcon?: ReactNode;
  buttonVariant?: AppButtonVariant;
  className?: string;
}

export function ImageInfoAction({
  image,
  imageAlt = "",
  title,
  description,
  buttonLabel,
  onButtonClick,
  buttonIcon,
  buttonVariant = "outline-blue",
  className = "",
}: ImageInfoActionProps) {
  return (
    <div className={`flex flex-col gap-5 sm:flex-row ${className}`}>
      {/* Image */}
      <div className="h-[114px] w-full shrink-0 overflow-hidden rounded-xl sm:w-[300px]">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Informations et action */}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <h3 className="text-lg font-bold text-[#202A44]">
          {title}
        </h3>

        <p className="text-base leading-6 text-[#667085]">
          {description}
        </p>

        <AppButton
          variant={buttonVariant}
          label={buttonLabel}
          icon={buttonIcon}
          onClick={onButtonClick}
        />
      </div>
    </div>
  );
}
