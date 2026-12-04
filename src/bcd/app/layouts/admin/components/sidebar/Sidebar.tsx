import { useState } from "react";

import { SidebarBrand } from "./SidebarBrand";
import { SidebarSearch } from "./SidebarSearch";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarUser } from "./SidebarUser";

import "./Sidebar.css";

export function Sidebar() {
  const [search, setSearch] = useState("");

  return (
    <aside className="bcd-sidebar">
      {/* Brand */}
      <SidebarBrand />

      {/* Search */}
      <div className="bcd-sidebar-search-wrapper">
        <SidebarSearch
          value={search}
          onChange={setSearch}
        />
      </div>

      {/* Scrollable navigation */}
      <div className="bcd-sidebar-scroll">
        <SidebarNavigation search={search} />
      </div>

      {/* User profile */}
      <SidebarUser />
    </aside>
  );
}