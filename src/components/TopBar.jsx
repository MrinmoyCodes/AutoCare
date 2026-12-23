import { Clock, Mail, Facebook, Instagram, Youtube, Linkedin, SearchCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function TopBar() {
  const { settings } = useApp();
  const socials = settings?.socialLinks || {};

  return (
    <div className="top-bar">
      <div className="container top-bar__inner">
        <div className="top-bar__left">
          <div className="top-bar__item">
            <Clock size={14} style={{ color: '#FF8A00' }} />
            <span>{settings.businessHours}</span>
          </div>
          <span className="top-bar__divider" aria-hidden="true" />
          <div className="top-bar__item">
            <Mail size={14} style={{ color: '#FF8A00' }} />
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </div>
        </div>

        <div className="top-bar__right">
          <Link to="/track-booking" className="top-bar__track-link">
            <SearchCheck size={14} />
            <span>Track Booking</span>
          </Link>
          <span style={{ color: 'rgba(255,255,255,0.72)' }}>Follow Us:</span>
          <div className="top-bar__socials">
            {socials.facebook && (
              <a
                href={socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="AutoCare on Facebook"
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
                aria-label="AutoCare on Instagram"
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
                aria-label="AutoCare on YouTube"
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
                aria-label="AutoCare on LinkedIn"
              >
                <Linkedin size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
