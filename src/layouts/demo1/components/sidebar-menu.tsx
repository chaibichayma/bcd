
import { useCallback, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity,
  Bell,
  List,
  Users,
  Inbox,
  Building2,
  Upload,
  Download,
  Megaphone,
  CalendarDays,
  Search,
  FileText,
  Newspaper,
  Image,
  Mail,
  Settings,
  Database,
  LayoutDashboard,
} from 'lucide-react';

import {
  AccordionMenu,
  AccordionMenuClassNames,
  AccordionMenuGroup,
  AccordionMenuItem,
  AccordionMenuLabel,
} from '@/components/ui/accordion-menu';

import { cn } from '@/lib/utils';

const MENU_GROUPS = [
  {
    heading: 'PILOTAGE',
    items: [
      { title: 'Tableau de bord', path: '/dashboard', icon: LayoutDashboard },
      { title: 'Notifications', path: '/notifications', icon: Bell, badge: 7 },
      { title: "Journal d’activité", path: '/activity-log', icon: List },
    ],
  },
  {
    heading: 'COMPTES',
    items: [
      { title: 'Comptes', path: '/accounts', icon: Users },
      { title: 'Demandes à instruire', path: '/accounts/requests', icon: Inbox, badge: 14 },
      { title: 'Structures à surveiller', path: '/accounts/monitoring', icon: Building2, badge: 4 },
      { title: 'Doublons', path: '/accounts/duplicates', icon: Users, badge: 2 },
      { title: 'Import en masse', path: '/accounts/import', icon: Upload },
      { title: 'Exports', path: '/accounts/exports', icon: Download },
    ],
  },
  {
    heading: 'ÉVÉNEMENTS',
    items: [
      { title: "Demandes d’organisation", path: '/events/requests', icon: Megaphone, badge: 2 },
      { title: 'Événements de réseautage', path: '/events/networking', icon: CalendarDays },
      { title: 'Cockpit du jour J', path: '/events/cockpit', icon: Activity },
    ],
  },
  {
    heading: 'CONTENUS',
    items: [
      { title: 'Contenus des membres', path: '/content/members', icon: FileText, badge: 11 },
      { title: 'Actualités et ressources', path: '/content/news', icon: Newspaper },
      {
  title: "Carrousel de l’accueil",
  path: "/bcd/content/carousel",
  icon: Image,
},
      { title: 'Pages fixes', path: '/content/pages', icon: FileText },
      { title: 'Médias', path: '/content/media', icon: Image },
    ],
  },
  {
    heading: 'MESSAGERIE ET CONTACT',
    items: [
      { title: 'Modération des messages', path: '/messages/moderation', icon: Mail },
      { title: 'Messages de contact', path: '/messages/contact', icon: Mail, badge: 6 },
      { title: 'Diffusion générale', path: '/messages/broadcast', icon: Megaphone },
    ],
  },
  {
    heading: 'PARAMÈTRES',
    items: [
      { title: 'Référentiels', path: '/settings/repositories', icon: Database },
      { title: 'Modèles d’emails', path: '/settings/email-templates', icon: Mail },
      { title: 'Référencement', path: '/settings/seo', icon: Settings },
      { title: 'Réglages', path: '/settings', icon: Settings },
      { title: 'Administrateurs', path: '/settings/administrators', icon: Users },
    ],
  },
];

export function SidebarMenu() {
  const { pathname } = useLocation();
  const [search, setSearch] = useState('');

  const matchPath = useCallback(
    (path: string) =>
      path === pathname || (path.length > 1 && pathname.startsWith(path)),
    [pathname],
  );

  const filteredGroups = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return MENU_GROUPS;

    return MENU_GROUPS
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(value),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [search]);

  const classNames: AccordionMenuClassNames = {
    root: 'space-y-5',
    group: 'gap-1',
    label:
      'px-3 pb-1 pt-2 text-[14px] font-bold tracking-[1.5px] text-[#8795C0]',
    separator: '',
    item: cn(
      'min-h-[47px] rounded-[10px] px-3 text-[16px] font-semibold',
      'text-[#E3E8F8] hover:bg-white/10 hover:text-white',
      'data-[selected=true]:!bg-white data-[selected=true]:!text-[#20294F]',
      'data-[selected=true]:font-bold',
    ),
    sub: '',
    subTrigger: '',
    subContent: '',
    indicator: '',
  };

  return (
    <div className="flex h-full min-h-0 flex-col px-3 pb-4 pt-4">
      {/* Recherche */}
      <div className="relative mb-6 shrink-0">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA6C8]"
        />
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher..."
          className="h-14 w-full rounded-xl border border-[#414A70] bg-[#242B4B] pl-11 pr-4 text-[16px] text-white outline-none placeholder:text-[#A3AED0] focus:border-[#7185BC]"
        />
      </div>

      {/* Navigation Metronic */}
      <div className="kt-scrollable-y-hover min-h-0 flex-1 overflow-y-auto">
        <AccordionMenu
          selectedValue={pathname}
          matchPath={matchPath}
          type="single"
          collapsible
          classNames={classNames}
        >
          {filteredGroups.map((group) => (
            <AccordionMenuGroup key={group.heading}>
              <AccordionMenuLabel>{group.heading}</AccordionMenuLabel>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <AccordionMenuItem
                    key={item.path}
                    value={item.path}
                    className="text-base"
                  >
                    <Link
                      to={item.path}
                      className="flex min-h-[47px] w-full items-center gap-3"
                    >
                      <Icon
                        size={19}
                        strokeWidth={2}
                        className="shrink-0 text-[#A5B0D0]"
                      />

                      <span className="min-w-0 flex-1 leading-tight">
                        {item.title}
                      </span>

                      {item.badge !== undefined && (
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFB91F] text-[14px] font-bold text-[#20294F]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </AccordionMenuItem>
                );
              })}
            </AccordionMenuGroup>
          ))}
        </AccordionMenu>
      </div>
    </div>
  );
}
