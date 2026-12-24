import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Check, AlertCircle, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatCurrency } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import ServiceCard, { ServiceIcon } from '../components/ServiceCard';

export default function ServiceDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { services, settings } = useApp();

  const service = services.find((s) => s.slug === slug);

  useDocumentTitle(
    service ? `${service.title} | ${settings.companyName}` : `Service Not Found | ${settings.companyName}`,
    service?.shortDescription || 'Detailed automotive service overview.'
  );

  if (!service) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '56px 24px', maxWidth: 560, margin: '0 auto' }}>
            <h2 style={{ marginBottom: 10 }}>Service Not Found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
              The requested car service could not be located. Explore all available services below.
            </p>
            <Button to="/services">Browse All Services</Button>
          </div>
        </div>
      </section>
    );
  }

  const related = services
    .filter((s) => s.slug !== service.slug)
    .filter((s) => (service.relatedSlugs || []).includes(s.slug) || true)
    .slice(0, 4);

  const handleBookService = () => {
    navigate('/book-service', {
      state: { prefillServiceSlug: service.slug, prefillServiceTitle: service.title },
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 10 }}>
            <span className="badge badge--warning">{service.category}</span>
            <span className="badge badge--info">
              <Clock size={13} /> Est. {service.duration}
            </span>
          </div>
          <h1>{service.title}</h1>
          <p>{service.shortDescription}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="booking-layout">
            {/* Left Detail Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={resolveImageSrc(service.image, service.imageKey)}
                  alt={service.title}
                  style={{ width: '100%', maxHeight: 380, objectFit: 'cover' }}
                />
                <div style={{ padding: 26 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div className="service-card__icon-box">
                      <ServiceIcon iconKey={service.iconKey} size={20} />
                    </div>
                    <h2 style={{ fontSize: '1.45rem' }}>Service Overview</h2>
                  </div>
                  <p style={{ color: 'var(--text-dark)', lineHeight: 1.75 }}>{service.fullDescription}</p>
                </div>
              </div>

              {/* Common Problems & Symptoms */}
              <div className="card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16 }}>
                  <AlertCircle size={20} style={{ color: 'var(--orange-primary)' }} />
                  <span>Common Problems &amp; Symptoms</span>
                </h3>
                <div className="form-grid-2">
                  {(service.problems || []).map((prob) => (
                    <div
                      key={prob}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        padding: 12,
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-light)',
                        fontSize: '0.89rem',
                      }}
                    >
                      <AlertCircle size={16} style={{ color: 'var(--orange-primary)', flexShrink: 0, marginTop: 3 }} />
                      <span>{prob}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's Included & Benefits */}
              <div className="form-grid-2">
                <div className="card">
                  <h3 style={{ marginBottom: 14 }}>What&apos;s Included</h3>
                  <ul className="why-list" style={{ marginTop: 0 }}>
                    {(service.included || []).map((inc) => (
                      <li key={inc}>
                        <span className="why-list__check">
                          <Check size={13} />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card">
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                    <Sparkles size={19} style={{ color: 'var(--orange-primary)' }} />
                    <span>Key Benefits</span>
                  </h3>
                  <ul className="why-list" style={{ marginTop: 0 }}>
                    {(service.benefits || []).map((ben) => (
                      <li key={ben}>
                        <span className="why-list__check" style={{ background: 'var(--navy-primary)' }}>
                          <Check size={13} />
                        </span>
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Sticky Booking Summary Card */}
            <aside className="card" style={{ position: 'sticky', top: 96 }}>
              <span className="eyebrow">SERVICE PRICING</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 4 }}>{service.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 18 }}>
                Transparent upfront quote with genuine parts &amp; warranty.
              </p>

              <div
                style={{
                  background: 'var(--bg-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: 18,
                  marginBottom: 20,
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Starting Price</div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    color: 'var(--orange-primary)',
                  }}
                >
                  {formatCurrency(service.price)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', marginTop: 6, color: 'var(--navy-primary)', fontWeight: 500 }}>
                  <Clock size={15} style={{ color: 'var(--orange-primary)' }} />
                  <span>Estimated Duration: {service.duration}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                <Button block size="lg" onClick={handleBookService}>
                  Book This Service <ArrowRight size={17} />
                </Button>
                <Button block variant="outline-navy" to="/pricing">
                  Compare Service Packages
                </Button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                <ShieldCheck size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <span>Includes 6-month / 5,000 km AutoCare workmanship warranty.</span>
              </div>
            </aside>
          </div>

          {/* Related Services */}
          <div style={{ marginTop: 56 }}>
            <div className="section-header">
              <div>
                <span className="eyebrow">EXPLORE MORE</span>
                <h2 className="section-title">Related Car Services</h2>
              </div>
              <Button to="/services" variant="outline-navy" size="sm">
                View All Services
              </Button>
            </div>
            <div className="services-grid-4">
              {related.map((srv) => (
                <ServiceCard key={srv.id} service={srv} variant="compact" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
