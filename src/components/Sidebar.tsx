import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="logo">StockCtrl</div>

      <nav className="nav">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">
          Dashboard
        </Link>
        <Link className={location.pathname === "/products" ? "active" : ""} to="/products">
          Products
        </Link>
        <Link className={location.pathname === "/raw-materials" ? "active" : ""} to="/raw-materials">
          Raw Materials
        </Link>
        <Link className={location.pathname === "/associations" ? "active" : ""} to="/associations">
          Associations
        </Link>
        <Link className={location.pathname === "/production-plan" ? "active" : ""} to="/production-plan">
          Production Plan
        </Link>
      </nav>
    </aside>
  );
}