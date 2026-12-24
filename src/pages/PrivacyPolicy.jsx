import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumb from '../components/Breadcrumb';

export default function PrivacyPolicy() {
  const { settings } = useApp();

  useDocumentTitle(
    `Privacy Policy | ${settings.companyName}`,
    'Learn how AutoCare collects, stores, and protects your personal and vehicle servicing information.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
          <h1>Privacy Policy</h1>
          <p>Last Updated: December 2026 &bull; {settings.companyName}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="card" style={{ maxWidth: 880, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>1. Information We Collect</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                When you book a car service, subscribe to our newsletter, or contact {settings.companyName}, we collect only the essential contact and vehicle details required to fulfill your service—such as your full name, phone number, email address, pickup address, vehicle registration number, make, and model.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>2. How We Use Your Data</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Your information is strictly used to schedule appointments, coordinate doorstep pickup and delivery, maintain accurate vehicle service histories, provide live tracking updates, and notify you about seasonal maintenance offers if you subscribe.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>3. Cloud Data Storage &amp; Security</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                All service bookings, vehicle details, and customer records on this platform are securely stored in Google Firebase Cloud Firestore protected by Firebase Authentication and strict role-based security rules without unauthorized third-party resale. You may request export or removal of your records at any time.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>4. Contact for Privacy Questions</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                If you have questions regarding our privacy practices, email us at{' '}
                <a href={`mailto:${settings.email}`} style={{ color: 'var(--orange-primary)', fontWeight: 600 }}>
                  {settings.email}
                </a>{' '}
                or visit {settings.address}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
