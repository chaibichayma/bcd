
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSettings } from '@/providers/settings-provider';
import { SidebarHeader } from './sidebar-header';
import { SidebarMenu } from './sidebar-menu';
import { Eye, LogOut } from 'lucide-react';

export function Sidebar() {
  const { settings } = useSettings();
  const { pathname } = useLocation();

  return (
    <aside
      className={cn(
        'sidebar !bg-[#171D3D] !border-0 lg:fixed lg:top-0 lg:bottom-0 lg:z-20 lg:flex flex-col items-stretch shrink-0 text-white',
        (settings.layouts.demo1.sidebarTheme === 'dark' ||
          pathname.includes('dark-sidebar')) &&
          'dark',
      )}
    >
      <SidebarHeader />

      <div className="flex-1 min-h-0 overflow-hidden">
        <SidebarMenu />
      </div>

      {/* Profil administrateur */}
      <div className="shrink-0 border-t border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FBBF24] text-sm font-bold text-[#171D3D]">
            AD
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              Administrateur
            </p>
            <p className="text-xs text-[#A7B0D0]">
              Super administrateur
            </p>
          </div>

          <button
            type="button"
            aria-label="Voir le profil"
            className="text-[#A7B0D0] hover:text-white"
          >
            <Eye size={18} />
          </button>

          <button
            type="button"
            aria-label="Déconnexion"
            className="text-[#A7B0D0] hover:text-white"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}
