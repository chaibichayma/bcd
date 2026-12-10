
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { SidebarBrand } from "./SidebarBrand";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarUser } from "./SidebarUser";

import "./Sidebar.css";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        type="button"
        className="bcd-sidebar-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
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
          <SidebarNavigation search="" />
        </div>

        <SidebarUser />
      </aside>
    </>
  );
}
