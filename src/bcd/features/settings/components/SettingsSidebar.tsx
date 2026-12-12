import { SETTINGS_MENU } from "../data/settings.data";

interface SettingsSidebarProps {
  activeSection: string;
  onSectionClick: (id: string) => void;
}

export function SettingsSidebar({
  activeSection,
  onSectionClick,
}: SettingsSidebarProps) {
  return (
    <aside className="w-full shrink-0 space-y-2 lg:w-[300px]">
      {SETTINGS_MENU.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSectionClick(item.id)}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold transition ${
              isActive
                ? "bg-white text-[#29356F] shadow-sm"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            <Icon size={19} className="shrink-0" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}