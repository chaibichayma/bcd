import { Link } from "react-router-dom";

export function SidebarBrand() {
  return (
    <div className="bcd-sidebar-brand">
      <Link to="/bcd/dashboard" className="bcd-brand-logo">
        <span className="bcd-logo-text">BCD</span>
        <span className="bcd-logo-caption">Business Country Desk</span>
      </Link>

      <span className="bcd-brand-section">
        ADMINISTRATION
      </span>
    </div>
  );
}