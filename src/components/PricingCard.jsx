import { useNavigate } from 'react-router-dom';
import { Wrench, Car, Crown, Check, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import Button from './Button';

const PKG_ICONS = {
  basic: Wrench,
  standard: Car,
  premium: Crown,
};

export default function PricingCard({ pkg }) {
  const navigate = useNavigate();
  const Icon = PKG_ICONS[pkg.id] || Car;
  const isFeatured = Boolean(pkg.featured);

  const handleBookPackage = () => {
    navigate('/book-service', {
      state: { prefillPackageId: pkg.id },
    });
  };

  return (
    <article className={`pricing-card ${isFeatured ? 'pricing-card--featured' : ''}`}>
      {isFeatured && <span className="pricing-card__badge">Most Popular</span>}

      <div className="pricing-card__header">
        <div className="pricing-card__icon">
          <Icon size={24} />
        </div>
        <div>
          <h3>{pkg.name}</h3>
          <p>{pkg.subtitle}</p>
        </div>
      </div>

      <div className="pricing-card__price">{formatCurrency(pkg.price)}</div>

      <ul className="pricing-card__features">
        {(pkg.features || []).map((feature) => (
          <li key={feature}>
            <Check size={17} className="pricing-card__check" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={isFeatured ? 'primary' : 'outline-navy'}
        block
        onClick={handleBookPackage}
      >
        Book Now {isFeatured && <ArrowRight size={16} />}
      </Button>
    </article>
  );
}
