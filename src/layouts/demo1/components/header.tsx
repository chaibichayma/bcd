
import {
  Bell,
  History,
  Search,
  Star,
  Sun,
} from "lucide-react";

import { useLocation } from "react-router-dom";

import { UserDropdownMenu } from "@/partials/topbar/user-dropdown-menu";
import { cn } from "@/lib/utils";

import { Container } from "@/components/common/container";
import { NotificationsSheet } from "@/partials/topbar/notifications-sheet";
import { Breadcrumb } from "./breadcrumb";

export function Header() {
  const { pathname } = useLocation();

  return (
    <header
      className={cn(
        "relative z-10 flex h-14 w-full min-w-0 shrink-0 items-center sm:h-[58px]",
        "border-b border-[#DDE3ED] bg-[#F2F5FA] text-[#202A44]"
      )}
    >
      <Container className="flex w-full min-w-0 items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4 lg:gap-4">

        {/* LEFT SECTION */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4 lg:gap-5">

          {/* FAVORITES */}
          <button
            type="button"
            aria-label="Favoris"
            className="hidden shrink-0 items-center text-[#48566A] transition hover:text-[#202A44] lg:flex"
          >
            <Star size={19} />
          </button>

          {/* BREADCRUMB */}
          {pathname.startsWith("/bcd") && (
            <div className="min-w-0 truncate text-xs text-[#48566A] sm:text-sm [&_*]:!text-[#48566A]">
              <Breadcrumb />
            </div>
          )}

        </div>

        {/* RIGHT SECTION */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-5">

          {/* SEARCH */}
          <div className="hidden h-9 min-w-0 items-center gap-2 rounded-xl border border-[#D5DCE8] bg-white px-3 transition focus-within:border-[#8795B5] md:flex md:w-36 lg:w-48">
            <Search
              size={16}
              className="shrink-0 text-[#7B879C]"
            />

            <input
              type="search"
              placeholder="Rechercher"
              className="w-full min-w-0 bg-transparent text-sm text-[#202A44] outline-none placeholder:text-[#98A2B3]"
            />
          </div>

          {/* DISPLAY MODE */}
          <button
            type="button"
            aria-label="Mode d'affichage"
            className="flex shrink-0 items-center justify-center text-[#48566A] transition hover:text-[#202A44]"
          >
            <Sun size={18} className="sm:size-[19px]" />
          </button>

          {/* HISTORY */}
          <button
            type="button"
            aria-label="Historique"
            className="flex shrink-0 items-center justify-center text-[#48566A] transition hover:text-[#202A44]"
          >
            <History size={18} className="sm:size-[19px]" />
          </button>

          {/* NOTIFICATIONS */}
          <NotificationsSheet
            trigger={
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex shrink-0 items-center justify-center text-[#48566A] transition hover:text-[#202A44]"
              >
                <Bell size={18} className="sm:size-[19px]" />

                <span className="absolute -right-1 -top-1 size-2 rounded-full bg-[#E56B6F]" />
              </button>
            }
          />

          {/* USER DROPDOWN */}
          <UserDropdownMenu
            trigger={
              <button
                type="button"
                className="hidden shrink-0 items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition hover:bg-[#E8ECF4] sm:flex"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E1E6F0] text-xs font-bold text-[#202A44]">
                  MB
                </div>

                <div className="hidden min-w-0 flex-col leading-tight md:flex">
                  <span className="truncate text-[13px] font-semibold text-[#202A44]">
                    Meriem Ben Amor
                  </span>

                  <span className="truncate text-[11px] text-[#7B879C]">
                    Administrateur régional · Sfax
                  </span>
                </div>
              </button>
            }
          />

        </div>
      </Container>
    </header>
  );
}
