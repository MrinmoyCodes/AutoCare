import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { X, ChevronDown, CalendarCheck, Phone, SearchCheck, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Logo from './Logo';
import Button from './Button';

export default function MobileDrawer({ isOpen, onClose }) {
  const { services, settings } = useApp();
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${isOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer__header">
          <Logo
            size="sm"
            customLogoUrl={settings.logoUrl}
            companyName={settings.companyName}
          />
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mobile-drawer__body">
          <nav className="mobile-nav-list">
            <NavLink to="/" end className="mobile-nav-link" onClick={onClose}>
              Home
            </NavLink>

            <div>
              <div className="mobile-nav-link" style={{ padding: 0 }}>
                <NavLink
                  to="/services"
                  className="mobile-nav-link"
                  style={{ flex: 1 }}
                  onClick={onClose}
                >
                  Services
                </NavLink>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-label="Toggle services submenu"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    color: 'var(--navy-primary)',
                  }}
                >
                  <ChevronDown
                    size={18}
                    style={{
                      transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
              </div>
              {servicesOpen && (
                <div className="mobile-sublist">
                  {services.map((srv) => (
                    <NavLink
                      key={srv.id}
                      to={`/services/${srv.slug}`}
                      className="mobile-sublink"
                      onClick={onClose}
                    >
                      {srv.title}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/pricing" className="mobile-nav-link" onClick={onClose}>
              Pricing
            </NavLink>
            <NavLink to="/about" className="mobile-nav-link" onClick={onClose}>
              About Us
            </NavLink>
            <NavLink to="/team" className="mobile-nav-link" onClick={onClose}>
              Our Team
            </NavLink>
            <NavLink to="/blog" className="mobile-nav-link" onClick={onClose}>
              Blog
            </NavLink>
            <NavLink to="/faq" className="mobile-nav-link" onClick={onClose}>
              FAQ
            </NavLink>
            <NavLink to="/track-booking" className="mobile-nav-link" onClick={onClose}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <SearchCheck size={16} /> Track Booking
              </span>
            </NavLink>
            <NavLink to="/contact" className="mobile-nav-link" onClick={onClose}>
              Contact
            </NavLink>
            <NavLink to="/admin" className="mobile-nav-link" onClick={onClose}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Shield size={16} /> Admin Dashboard
              </span>
            </NavLink>
          </nav>
        </div>

        <div className="mobile-drawer__footer">
          <a
            href={`tel:${settings.phone.replace(/\s+/g, '')}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 600,
              fontSize: '0.9rem',
              color: 'var(--navy-primary)',
            }}
          >
            <Phone size={16} style={{ color: 'var(--orange-primary)' }} />
            <span>{settings.phone}</span>
          </a>
          <Button to="/book-service" block onClick={onClose}>
            <CalendarCheck size={17} />
            Book a Service
          </Button>
        </div>
      </aside>
    </>
  );
}
