import { Eye, LogOut } from "lucide-react";

export function SidebarUser() {
  return (
    <div className="bcd-sidebar-user">
      <div className="bcd-user-avatar">PS</div>

      <div className="bcd-user-info">
        <span className="bcd-user-name">Patti Smyth</span>
        <span className="bcd-user-role">Super Admin</span>
      </div>

      <button type="button" aria-label="Voir le profil">
        <Eye size={19} />
      </button>

      <button type="button" aria-label="Déconnexion">
        <LogOut size={19} />
      </button>
    </div>
  );
}