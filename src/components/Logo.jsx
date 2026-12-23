import { Link } from 'react-router-dom';
import { IMAGES } from '../assets';

export default function Logo({
  light = false,
  variant = 'default',
  size = 'md',
  customLogoUrl = '',
  companyName = 'AutoCare',
}) {
  if (variant === 'footer') {
    return (
      <Link
        to="/"
        className="brand-logo brand-logo--light brand-logo--footer"
        aria-label={`${companyName} Home`}
      >
        <img
          src={IMAGES.logoFooter}
          alt={`${companyName} – Car Service & Repair`}
          style={{
            height: 54,
            width: 'auto',
            maxWidth: 190,
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Link>
    );
  }

  const defaultSrc = light ? IMAGES.logoLight : IMAGES.logoDark;
  const imgSrc = customLogoUrl || defaultSrc;

  return (
    <Link
      to="/"
      className={`brand-logo ${light ? 'brand-logo--light' : ''}`}
      aria-label={`${companyName} Home`}
    >
      <img
        src={imgSrc}
        alt={`${companyName} – Car Service & Repair`}
        style={{
          height: size === 'sm' ? 40 : 48,
          maxWidth: size === 'sm' ? 142 : 172,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Link>
  );
}
