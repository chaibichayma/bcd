
import { ChevronFirst } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSettings } from '@/providers/settings-provider';
import { Button } from '@/components/ui/button';

export function SidebarHeader() {
  const { settings, storeOption } = useSettings();

  const handleToggleClick = () => {
    storeOption(
      'layouts.demo1.sidebarCollapse',
      !settings.layouts.demo1.sidebarCollapse,
    );
  };

  return (
    <div className="sidebar-header flex min-h-[90px] items-center justify-between border-b border-white/10 px-6 shrink-0">
      <Link to="/" className="flex items-center gap-5">
        <div className="flex flex-col">
          <span className="text-[34px] font-bold leading-none tracking-tight text-white">
            BCD
          </span>
          <span className="text-[6px] leading-tight text-white">
            Business Country Desk
          </span>
        </div>

        <span className="text-[16px] font-bold tracking-[2px] text-[#9DBCEB]">
          ADMINISTRATION
        </span>
      </Link>

      <Button
        onClick={handleToggleClick}
        size="sm"
        mode="icon"
        variant="outline"
        className={cn(
          'size-7 absolute start-full top-2/4 rtl:translate-x-2/4 -translate-x-2/4 -translate-y-2/4',
          settings.layouts.demo1.sidebarCollapse
            ? 'ltr:rotate-180'
            : 'rtl:rotate-180',
        )}
      >
        <ChevronFirst className="size-4!" />
      </Button>
    </div>
  );
}
