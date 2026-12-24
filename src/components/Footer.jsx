import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isValidEmail } from '../utils/validation';
import Logo from './Logo';

export default function Footer() {
  const { services, settings, subscribeNewsletter, showToast } = useApp();
  const [email, setEmail] = useState('');
  const socials = settings?.socialLinks || {};

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const ok = await subscribeNewsletter(email);
    if (ok) setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Logo variant="footer" companyName={settings.companyName} />
            <p className="footer-brand__desc">
              Your trusted car service partner for periodic maintenance, diagnostics, genuine repairs, and overall automotive care.
            </p>
            <div className="top-bar__socials">
              {socials.facebook && (
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="Facebook"
                >
                  <Facebook size={13} />
                </a>
              )}
              {socials.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="Instagram"
                >
                  <Instagram size={13} />
                </a>
              )}
              {socials.youtube && (
                <a
                  href={socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="YouTube"
                >
                  <Youtube size={13} />
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/blog">Blogs</Link></li>
              <li><Link to="/track-booking">Track Booking</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/admin">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              {services.slice(0, 7).map((srv) => (
                <li key={srv.id}>
                  <Link to={`/services/${srv.slug}`}>{srv.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>{settings.address}</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={16} />
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`}>{settings.phone}</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
              <div className="footer-contact-item">
                <Clock size={16} />
                <span>{settings.businessHours}</span>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.74)' }}>
              Subscribe to get service offers, maintenance tips and seasonal checkup alerts.
            </p>
            <form className="footer-newsletter__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email address"
              />
              <button
                type="submit"
                className="footer-newsletter__btn"
                aria-label="Subscribe to newsletter"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {settings.companyName}. All Rights Reserved.</p>
          <div className="footer-bottom__links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
