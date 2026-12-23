import { Home, Wrench, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Button from '../components/Button';

export default function NotFound() {
  const { settings } = useApp();

  useDocumentTitle(
    `404 – Page Not Found | ${settings.companyName}`,
    'The page you are looking for does not exist.'
  );

  return (
    <section className="section section--light" style={{ minHeight: '66vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div
          className="card"
          style={{
            maxWidth: 620,
            margin: '0 auto',
            textAlign: 'center',
            padding: '52px 28px',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--orange-soft)',
              color: 'var(--orange-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
            }}
          >
            <AlertTriangle size={36} />
          </div>

          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '4.2rem',
              fontWeight: 800,
              color: 'var(--navy-primary)',
              lineHeight: 1,
            }}
          >
            4<span style={{ color: 'var(--orange-primary)' }}>0</span>4
          </div>

          <h1 style={{ fontSize: '1.6rem', margin: '12px 0 10px' }}>
            Looks Like You Took a Wrong Turn
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 26, fontSize: '0.95rem' }}>
            The route you requested isn&apos;t in our service bay. Let&apos;s get you back on track!
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Button to="/">
              <Home size={17} /> Back to Homepage
            </Button>
            <Button to="/services" variant="outline-navy">
              <Wrench size={17} /> Explore Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
