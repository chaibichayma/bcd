import { InfoNote } from "@/components/common/info-note";

interface IdentityLogoProps {
  logo: string;
}

export function IdentityLogo({ logo }: IdentityLogoProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <img
        src={logo}
        alt="Logo BCD"
        className="h-16 w-24 shrink-0 object-contain"
      />

      <div className="min-w-0">
        <h3 className="text-lg font-bold text-[#202A44]">
          Logo
        </h3>

        <InfoNote
          message="Fourni par le client · versions couleur et blanche · favicon en mosaïque (SVG, ICO, PNG)"
          className="mt-1"
        />
      </div>
    </div>
  );
}