import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { MapPin, Phone, CalendarCheck, ChevronDown, Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Logo from './Logo';
import Button from './Button';
import MobileDrawer from './MobileDrawer';

export default function Header() {
  const { services, settings } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Logo customLogoUrl={settings.logoUrl} companyName={settings.companyName} />

          <nav className="main-nav" aria-label="Main Navigation">
            <div className="nav-item">
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </div>

            <div className="nav-item">
              <NavLink to="/services" className="nav-link">
                <span>Services</span>
                <ChevronDown size={15} />
              </NavLink>
              <div className="nav-dropdown" role="menu">
                {services.map((srv) => (
                  <NavLink
                    key={srv.id}
                    to={`/services/${srv.slug}`}
                    className="nav-dropdown__link"
                    role="menuitem"
                  >
                    <span>{srv.title}</span>
                  </NavLink>
                ))}
                <div className="nav-dropdown__divider" />
                <Link
                  to="/services"
                  className="nav-dropdown__link"
                  style={{ color: 'var(--orange-primary)', fontWeight: 700 }}
                >
                  View All Services &rarr;
                </Link>
              </div>
            </div>

            <div className="nav-item">
              <NavLink to="/pricing" className="nav-link">
                Pricing
              </NavLink>
            </div>

            <div className="nav-item">
              <NavLink to="/about" className="nav-link">
                <span>About Us</span>
                <ChevronDown size={15} />
              </NavLink>
              <div className="nav-dropdown" role="menu">
                <NavLink to="/about" className="nav-dropdown__link" role="menuitem">
                  About AutoCare
                </NavLink>
                <NavLink to="/team" className="nav-dropdown__link" role="menuitem">
                  Our Team
                </NavLink>
                <NavLink to="/track-booking" className="nav-dropdown__link" role="menuitem">
                  Track Booking
                </NavLink>
                <NavLink to="/faq" className="nav-dropdown__link" role="menuitem">
                  FAQ
                </NavLink>
                <div className="nav-dropdown__divider" />
                <NavLink to="/admin" className="nav-dropdown__link" role="menuitem">
                  Admin Portal
                </NavLink>
              </div>
            </div>

            <div className="nav-item">
              <NavLink to="/blog" className="nav-link">
                Blogs
              </NavLink>
            </div>

            <div className="nav-item">
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </div>
          </nav>

          <div className="header-actions">
            <div className="header-meta">
              <span className="header-meta__item header-meta__location">
                <MapPin size={16} className="header-meta__icon" />
                <span>{settings.city}</span>
              </span>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="header-meta__item"
              >
                <Phone size={16} className="header-meta__icon" />
                <span>{settings.phone}</span>
              </a>
            </div>

            <Button to="/book-service" size="sm">
              <CalendarCheck size={16} />
              <span>Book a Service</span>
            </Button>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
