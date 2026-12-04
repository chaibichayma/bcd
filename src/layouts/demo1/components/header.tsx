
import { useEffect, useState } from "react";
import { Bell, Languages, Menu } from "lucide-react";
import { useLocation } from "react-router";
import { Link } from "react-router-dom";

import { toAbsoluteUrl } from "@/lib/helpers";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Container } from "@/components/common/container";
import { NotificationsSheet } from "@/partials/topbar/notifications-sheet";
import { Breadcrumb } from "./breadcrumb";
import { SidebarMenu } from "./sidebar-menu";

export function Header() {
  const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);

  const { pathname } = useLocation();
  const mobileMode = useIsMobile();

  useEffect(() => {
    setIsSidebarSheetOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "relative z-10 flex h-16 w-full shrink-0 items-stretch",
        "border-b border-[#E1E5EB] bg-[#F0F3FA]"
      )}
    >
      <Container className="flex w-full items-center justify-between">

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/" className="shrink-0">
            <img
              src={toAbsoluteUrl("/media/app/mini-logo.svg")}
              className="h-[25px]"
              alt="Logo"
            />
          </Link>

          {mobileMode && (
            <Sheet
              open={isSidebarSheetOpen}
              onOpenChange={setIsSidebarSheetOpen}
            >
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" mode="icon">
                  <Menu />
                </Button>
              </SheetTrigger>

              <SheetContent
                className="w-[275px] gap-0 p-0"
                side="left"
                close={false}
              >
                <SheetHeader className="space-y-0 p-0" />

                <SheetBody className="overflow-y-auto p-0">
                  <SidebarMenu />
                </SheetBody>
              </SheetContent>
            </Sheet>
          )}
        </div>

        {/* Breadcrumb */}
        <div>
          {pathname.startsWith("/bcd") && <Breadcrumb />}
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-8">

          {/* Notifications */}
          <NotificationsSheet
            trigger={
              <button
                type="button"
                className="flex items-center gap-2 text-[#48566A] transition-colors hover:text-primary"
              >
                <Bell className="size-[17px]" />

                <span className="text-[17px] font-semibold">
                  7 non lues
                </span>
              </button>
            }
          />

          {/* Language */}
          <button
            type="button"
            className="flex items-center gap-2 text-[#48566A] transition-colors hover:text-primary"
          >
            <Languages className="size-[17px]" />

            <span className="text-[16px] font-semibold">
              FR
            </span>
          </button>

        </div>
      </Container>
    </header>
  );
}
