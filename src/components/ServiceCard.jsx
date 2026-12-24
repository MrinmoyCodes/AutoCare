import { Link, useNavigate } from 'react-router-dom';
import {
  Droplets,
  Disc,
  BatteryCharging,
  Wind,
  CircleDot,
  Cpu,
  Wrench,
  Settings,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import Button from './Button';

const ICON_MAP = {
  oil: Droplets,
  brake: Disc,
  battery: BatteryCharging,
  ac: Wind,
  tire: CircleDot,
  engine: Cpu,
  suspension: Wrench,
  general: Settings,
};

export function ServiceIcon({ iconKey, size = 20 }) {
  const Icon = ICON_MAP[iconKey] || Settings;
  return <Icon size={size} />;
}

export default function ServiceCard({ service, variant = 'compact' }) {
  const navigate = useNavigate();
  const imgSrc = resolveImageSrc(service.image, service.imageKey);

  const handleBookNow = () => {
    navigate('/book-service', {
      state: { prefillServiceSlug: service.slug, prefillServiceTitle: service.title },
    });
  };

  if (variant === 'compact') {
    return (
      <Link to={`/services/${service.slug}`} className="service-card" aria-label={service.title}>
        <div className="service-card__media">
          <img
            src={imgSrc}
            alt={service.title}
            className="service-card__img"
            loading="lazy"
          />
          <span className="service-card__price-pill">From {formatCurrency(service.price)}</span>
        </div>
        <div className="service-card__compact-footer">
          <div className="service-card__icon-box">
            <ServiceIcon iconKey={service.iconKey} size={20} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 className="service-card__title">{service.title}</h3>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{service.duration}</span>
          </div>
          <ArrowRight size={16} style={{ color: 'var(--orange-primary)', flexShrink: 0 }} />
        </div>
      </Link>
    );
  }

  return (
    <article className="service-card">
      <div className="service-card__media">
        <img
          src={imgSrc}
          alt={service.title}
          className="service-card__img"
          loading="lazy"
        />
        <span className="service-card__price-pill">{service.category}</span>
      </div>
      <div className="service-card__body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="service-card__icon-box">
            <ServiceIcon iconKey={service.iconKey} size={18} />
          </div>
          <h3 className="service-card__title">{service.title}</h3>
        </div>
        <p className="service-card__desc">{service.shortDescription}</p>
        <div className="service-card__meta">
          <span>
            Starting at <strong>{formatCurrency(service.price)}</strong>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
            <Clock size={14} /> {service.duration}
          </span>
        </div>
        <div className="service-card__actions">
          <Button variant="outline-navy" size="sm" to={`/services/${service.slug}`}>
            View Details
          </Button>
          <Button variant="primary" size="sm" onClick={handleBookNow}>
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}
