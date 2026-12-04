import { Search, X } from "lucide-react";

interface SidebarSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function SidebarSearch({
  value,
  onChange,
}: SidebarSearchProps) {
  return (
    <div className="bcd-sidebar-search">
      <Search size={19} />

      <input
        type="text"
        placeholder="Rechercher..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Rechercher dans le menu"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Effacer la recherche"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}