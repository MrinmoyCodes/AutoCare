import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumb from '../components/Breadcrumb';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';

export default function Services() {
  const { services, settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useDocumentTitle(
    `Car Services & Repairs | ${settings.companyName}`,
    'Explore AutoCare’s full suite of car services including General Car Service, Oil & Filter Change, Brake Repair, Battery Replacement, AC Repair, Tires, Engine Diagnostics & Suspension.'
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ['All', ...unique];
  }, [services]);

  const filtered = useMemo(() => {
    return services.filter((srv) => {
      const matchCategory = selectedCategory === 'All' || srv.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchQuery =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [services, selectedCategory, searchTerm]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Services' }]} />
          <h1>Our Car Services &amp; Repairs</h1>
          <p>
            Comprehensive mechanical, electrical, climate, and periodic maintenance performed by certified technicians using genuine parts.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {/* Filter & Search Bar */}
          <div
            className="card"
            style={{
              marginBottom: 30,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--navy-primary)' }}>
                <SlidersHorizontal size={18} style={{ color: 'var(--orange-primary)' }} />
                <span>Filter by Service Category</span>
              </div>

              <div style={{ position: 'relative', width: 'min(320px, 100%)' }}>
                <Search
                  size={17}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: 38 }}
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search car services"
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn btn-sm ${
                    selectedCategory === cat ? 'btn-primary' : 'btn-outline-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          {filtered.length > 0 ? (
            <div className="services-grid-4">
              {filtered.map((srv) => (
                <ServiceCard key={srv.id} service={srv} variant="detailed" />
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <h3 style={{ marginBottom: 8 }}>No Matching Services Found</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
                Try clearing your search query or selecting &ldquo;All&rdquo; categories.
              </p>
              <Button
                variant="outline-navy"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchTerm('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="promo-banner" style={{ marginTop: 48 }}>
            <div className="promo-banner__left">
              <h3>Not Sure Which Service Your Car Needs?</h3>
              <p>Book a complete diagnostic inspection or choose a value-packed service plan.</p>
            </div>
            <div className="promo-banner__center">
              <Button to="/pricing" variant="outline-white">
                View Packages
              </Button>
              <Button to="/book-service">
                Book a Service <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
