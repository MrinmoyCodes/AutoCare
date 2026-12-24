import { useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  Wrench,
  Users,
  MessageSquareQuote,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AdminLogin from '../admin/AdminLogin';
import Logo from '../components/Logo';
import Button from '../components/Button';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'Manage Bookings', icon: CalendarCheck },
  { to: '/admin/services', label: 'Services & Pricing', icon: Wrench },
  { to: '/admin/customers', label: 'Manage Customers', icon: Users },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/blog', label: 'Manage Blog', icon: FileText },
  { to: '/admin/settings', label: 'Settings & Backup', icon: SettingsIcon },
];

export default function AdminLayout() {
  const { adminSession, authLoading, logoutAdmin, settings } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  if (authLoading) {
    return (
      <div className="admin-login-page">
        <div className="card" style={{ padding: '28px 36px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: 6 }}>Verifying Firebase Session...</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>Please wait a moment.</p>
        </div>
      </div>
    );
  }

  if (!adminSession) {
    return <AdminLogin />;
  }

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.end ? pathname === item.to : pathname.startsWith(item.to)
    ) || NAV_ITEMS[0];

  return (
    <div className="admin-shell">
      {sidebarOpen && (
        <div
          className="drawer-backdrop open"
          style={{ zIndex: 140 }}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar__brand">
          <Logo
            light
            size="sm"
            customLogoUrl={settings.logoUrl}
            companyName={settings.companyName}
          />
          <button
            type="button"
            className="admin-menu-toggle"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-sidebar__nav" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="admin-nav-link"
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <Link
            to="/"
            className="admin-nav-link"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <ExternalLink size={17} />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            onClick={logoutAdmin}
            className="admin-nav-link"
            style={{
              background: 'transparent',
              border: 'none',
              width: '100%',
              cursor: 'pointer',
              color: '#FCA5A5',
            }}
          >
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <div className="admin-topbar__title-wrap">
              <h2 className="admin-topbar__title">{currentNav.label}</h2>
              <span className="admin-topbar__sub">
                {settings.companyName} Administration
              </span>
            </div>
          </div>

          <div className="admin-topbar__actions">
            <Button to="/" variant="outline-navy" size="sm">
              <ExternalLink size={15} /> Live Site
            </Button>
            <div className="admin-topbar__user">
              {adminSession.email}
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
