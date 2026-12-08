import { AppButton } from "./app-button";

interface MessagePreviewCardProps {
  logoSrc: string;
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick?: () => void;
}

export function MessagePreviewCard({
  logoSrc,
  title,
  description,
  buttonLabel,
  onButtonClick,
}: MessagePreviewCardProps) {
  return (
    <div className="w-full rounded-xl border border-[#DCE1EA] bg-white p-6">
      {/* Logo */}
      <div className="border-b border-[#DCE1EA] pb-5">
        <img
          src={logoSrc}
          alt="BCD Logo"
          className="h-12 w-auto object-contain"
        />
      </div>

      {/* Email content */}
      <div className="pt-4">
        <h2 className="mb-4 text-xl font-bold text-[#202A44]">
          {title}
        </h2>

        <p className="mb-5 whitespace-pre-line text-lg leading-8 text-[#596579]">
          {description}
        </p>

        {/* Action button */}
        <AppButton
  variant="burgundy"
  label={buttonLabel}
  onClick={onButtonClick}
/>
      </div>
    </div>
  );
}
