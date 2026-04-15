import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Truck, CreditCard, UtensilsCrossed, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { path: '/admin/subscribers', label: 'Subscribers', icon: Users },
  { path: '/admin/today', label: 'Deliveries', icon: Truck },
  { path: '/admin/billing', label: 'Billing', icon: CreditCard },
  { path: '/admin/menu', label: 'Menu', icon: UtensilsCrossed },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-logo">Zestara.</Link>
          <span className="admin-badge">Operations</span>
        </div>

        <nav className="admin-nav">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-link">
            <ArrowLeft size={18} />
            <span>Back to site</span>
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
