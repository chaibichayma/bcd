
import { useState } from "react";
import { Menu } from "lucide-react";

import { SidebarBrand } from "./SidebarBrand";
import { SidebarNavigation } from "./SidebarNavigation";
import "./Sidebar.css";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger button */}
      <button
        type="button"
        className="bcd-sidebar-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Ouvrir ou fermer le menu"
        aria-expanded={isOpen}
      >
        <Menu size={24} />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="bcd-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`bcd-sidebar ${isOpen ? "is-open" : ""}`}>
        <SidebarBrand />

        <div className="bcd-sidebar-scroll">
          <SidebarNavigation
            search=""
            onNavigate={closeSidebar}
          />
        </div>
      </aside>
    </>
  );
}
