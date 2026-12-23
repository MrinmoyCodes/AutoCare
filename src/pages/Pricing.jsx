import { Check, Minus, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FAQ_ITEMS } from '../utils/seedData';
import { formatCurrency } from '../utils/helpers';
import Breadcrumb from '../components/Breadcrumb';
import PricingCard from '../components/PricingCard';
import FAQAccordion from '../components/FAQAccordion';
import Button from '../components/Button';

const COMPARISON_ROWS = [
  { feature: 'Engine Oil & Oil Filter Replacement', basic: true, standard: true, premium: true },
  { feature: '30-Point Safety & Fluid Top-up', basic: true, standard: true, premium: true },
  { feature: 'Digital Vehicle Health Report', basic: true, standard: true, premium: true },
  { feature: 'Front & Rear Brake Inspection & Cleaning', basic: false, standard: true, premium: true },
  { feature: 'AC Cooling Check & Anti-Bacterial Sanitization', basic: false, standard: true, premium: true },
  { feature: 'Battery Load & Alternator Health Check', basic: false, standard: true, premium: true },
  { feature: 'OEM Engine & System OBD-II Diagnostic Scan', basic: false, standard: false, premium: true },
  { feature: 'Suspension, Struts & Steering Check', basic: false, standard: false, premium: true },
  { feature: '3D Wheel Alignment & Spin Balancing', basic: false, standard: false, premium: true },
  { feature: 'Priority Express Bay & Extended Warranty', basic: false, standard: false, premium: true },
];

export default function Pricing() {
  const { packages, settings } = useApp();
  const pricingFaqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Pricing' || f.category === 'Payments' || f.category === 'Warranty'
  );

  useDocumentTitle(
    `Service Packages & Pricing | ${settings.companyName}`,
    'Transparent car servicing pricing plans: Basic Service, Standard Service, and Premium Service with comparison matrix and zero hidden fees.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Pricing' }]} />
          <h1>Transparent Service Packages</h1>
          <p>
            Value-packed car maintenance plans designed with genuine parts, certified technicians, and zero hidden charges.
          </p>
        </div>
      </section>

      {/* 3 Package Cards */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">SERVICE PACKAGES</span>
            <h2 className="section-title">Choose the Right Plan for Your Car</h2>
            <p className="section-subtitle">
              All package rates can be booked online with complimentary pickup &amp; drop-off.
            </p>
          </div>

          <div className="pricing-grid">
            {packages.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">SIDE-BY-SIDE COMPARISON</span>
            <h2 className="section-title">Package Feature Matrix</h2>
          </div>

          <div className="table-responsive pricing-matrix-desktop">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Included Checkpoints &amp; Services</th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} style={{ textAlign: 'center' }}>
                      {pkg.name} ({formatCurrency(pkg.price)})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td style={{ fontWeight: 500 }}>{row.feature}</td>
                    <td style={{ textAlign: 'center' }}>
                      {row.basic ? (
                        <Check size={18} style={{ color: 'var(--success)', margin: '0 auto' }} />
                      ) : (
                        <Minus size={18} style={{ color: '#cbd5e1', margin: '0 auto' }} />
                      )}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {row.standard ? (
                        <Check size={18} style={{ color: 'var(--success)', margin: '0 auto' }} />
                      ) : (
                        <Minus size={18} style={{ color: '#cbd5e1', margin: '0 auto' }} />
                      )}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {row.premium ? (
                        <Check size={18} style={{ color: 'var(--success)', margin: '0 auto' }} />
                      ) : (
                        <Minus size={18} style={{ color: '#cbd5e1', margin: '0 auto' }} />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pricing-matrix-mobile">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="card"
                style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy-primary)' }}>
                  {row.feature}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 8,
                    textAlign: 'center',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                  }}
                >
                  {[
                    { key: 'basic', label: 'Basic', ok: row.basic },
                    { key: 'standard', label: 'Standard', ok: row.standard },
                    { key: 'premium', label: 'Premium', ok: row.premium },
                  ].map((col) => (
                    <div
                      key={col.key}
                      style={{
                        padding: '6px 4px',
                        borderRadius: 'var(--radius-sm)',
                        background: col.ok ? 'var(--success-bg)' : 'var(--bg-light)',
                        color: col.ok ? 'var(--success)' : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                      }}
                    >
                      {col.ok ? <Check size={13} /> : <Minus size={13} />}
                      <span>{col.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQs + CTA */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">PRICING CLARITY</span>
              <h2 className="section-title">Pricing &amp; Warranty FAQs</h2>
            </div>
            <Button to="/book-service">
              Schedule Your Service <ArrowRight size={17} />
            </Button>
          </div>
          <FAQAccordion items={pricingFaqs} defaultOpenIndex={0} />
        </div>
      </section>
    </>
  );
}
