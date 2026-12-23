import { useState } from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FAQ_ITEMS } from '../utils/seedData';
import Breadcrumb from '../components/Breadcrumb';
import FAQAccordion from '../components/FAQAccordion';
import Button from '../components/Button';

const FAQ_CATEGORIES = [
  'All',
  'General Questions',
  'Booking',
  'Pricing',
  'Car Servicing',
  'Warranty',
  'Payments',
];

export default function FAQ() {
  const { settings } = useApp();
  const [activeCat, setActiveCat] = useState('All');

  useDocumentTitle(
    `Frequently Asked Questions | ${settings.companyName}`,
    'Find clear answers about AutoCare bookings, service pricing, genuine OEM parts, warranty coverage, and accepted payments.'
  );

  const items =
    activeCat === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCat);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'FAQ' }]} />
          <h1>Frequently Asked Questions</h1>
          <p>
            Everything you need to know about our car servicing workflow, transparent pricing, warranty, and pickup options.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`btn btn-sm ${activeCat === cat ? 'btn-primary' : 'btn-outline-navy'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <FAQAccordion key={activeCat} items={items} defaultOpenIndex={0} />

          <div
            className="card"
            style={{
              marginTop: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="benefit-item__icon">
                <HelpCircle size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem' }}>Still have a question about your car?</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Talk directly with our service advisors or schedule a quick inspection.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button to="/contact" variant="outline-navy">
                Contact Support
              </Button>
              <Button to="/book-service">
                Book a Service <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
