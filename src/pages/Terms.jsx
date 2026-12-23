import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumb from '../components/Breadcrumb';

export default function Terms() {
  const { settings } = useApp();

  useDocumentTitle(
    `Terms & Conditions | ${settings.companyName}`,
    'Review the service booking terms, estimates, warranty terms, and customer responsibilities at AutoCare.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />
          <h1>Terms &amp; Conditions</h1>
          <p>Effective Date: December 2026 &bull; {settings.companyName}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="card" style={{ maxWidth: 880, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>1. Service Estimates &amp; Approvals</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Package prices listed on {settings.companyName} cover all specified inspection points, labor, and standard consumables. Any unforeseen mechanical repairs identified during inspection are quoted separately and performed only after receiving your explicit approval.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>2. Appointments &amp; Cancellations</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Customers may cancel or reschedule bookings free of charge prior to workshop check-in using our online Track Booking page or by calling {settings.phone}.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>3. Service &amp; Parts Warranty</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Workmanship performed by {settings.companyName} is covered under our 6-month / 5,000 km service warranty (whichever occurs earlier). Batteries and OEM replacement components carry respective manufacturer warranties as noted on your invoice.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>4. Personal Belongings &amp; Pickup</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                We advise removing valuables and loose items from your cabin prior to doorstep pickup or drop-off. A joint walk-around inventory checklist is recorded at vehicle handover.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
