import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { CheckCircle2, Printer, Home, SearchCheck, Calendar, Car, User, Wrench, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatCurrency, formatDate, getStatusVariant } from '../utils/helpers';
import Button from '../components/Button';
import Breadcrumb from '../components/Breadcrumb';

export default function BookingConfirmation() {
  const { id } = useParams();
  const location = useLocation();
  const { bookings, settings, getBookingById } = useApp();

  const initialBooking =
    location.state?.booking ||
    bookings.find((b) => b.id.toLowerCase() === String(id || '').toLowerCase()) ||
    null;

  const [booking, setBooking] = useState(initialBooking);
  const [loading, setLoading] = useState(!initialBooking);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!id) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const fetched = await getBookingById(id);
        if (active && fetched) {
          setBooking(fetched);
        }
      } catch (err) {
        console.error('[BookingConfirmation] Load failed:', err);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, getBookingById]);

  useDocumentTitle(
    booking ? `Booking Confirmed – ${booking.id} | ${settings.companyName}` : `Booking Confirmation | ${settings.companyName}`,
    'View and print your AutoCare service appointment confirmation.'
  );

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ marginBottom: 8 }}>Loading Booking Confirmation...</h2>
            <p style={{ color: 'var(--text-muted)' }}>Retrieving record {id} from Firestore.</p>
          </div>
        </div>
      </section>
    );
  }

  if (!booking) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ marginBottom: 10 }}>Booking Record Not Found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
              We couldn&apos;t find a booking with ID <strong>{id}</strong>. Check your Booking ID or track your service status directly.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Button to="/track-booking">Track Booking</Button>
              <Button to="/" variant="outline-navy">Back to Home</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero no-print">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Book a Service', to: '/book-service' },
              { label: `Confirmation (${booking.id})` },
            ]}
          />
          <h1>Booking Confirmed</h1>
          <p>Your appointment has been scheduled and saved to Cloud Firestore. Keep your Booking ID handy for live tracking.</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="card" style={{ maxWidth: 860, margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                flexWrap: 'wrap',
                paddingBottom: 22,
                borderBottom: '1px solid var(--border-color)',
                marginBottom: 24,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: 'var(--success-bg)',
                    color: 'var(--success)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <CheckCircle2 size={30} />
                </div>
                <div>
                  <span className="badge badge--success" style={{ marginBottom: 4 }}>
                    Successfully Scheduled
                  </span>
                  <h2 style={{ fontSize: '1.45rem' }}>Booking ID: {booking.id}</h2>
                </div>
              </div>

              <span className={`badge badge--${getStatusVariant(booking.status)}`} style={{ fontSize: '0.84rem', padding: '6px 14px' }}>
                Status: {booking.status}
              </span>
            </div>

            {location.state?.emailNotification?.sent && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--success-bg)',
                  color: 'var(--success)',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  marginBottom: 20,
                }}
              >
                <Mail size={18} style={{ flexShrink: 0 }} />
                <span>
                  A booking confirmation email has been sent to <strong>{booking.email}</strong>.
                  You&apos;ll also receive updates by email as your service progresses.
                </span>
              </div>
            )}

            <div className="form-grid-2" style={{ gap: 20, marginBottom: 24 }}>
              <div style={{ padding: 18, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <User size={17} style={{ color: 'var(--orange-primary)' }} />
                  Customer Details
                </h4>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{booking.customerName}</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{booking.phone}</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{booking.email}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  {booking.address}, {booking.city} – {booking.pinCode}
                </p>
              </div>

              <div style={{ padding: 18, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Car size={17} style={{ color: 'var(--orange-primary)' }} />
                  Vehicle Details
                </h4>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {booking.carBrand} {booking.carModel}
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Registration: <strong>{booking.registrationNumber}</strong>
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Fuel: {booking.fuelType} &bull; Year: {booking.manufacturingYear}
                </p>
              </div>

              <div style={{ padding: 18, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Calendar size={17} style={{ color: 'var(--orange-primary)' }} />
                  Appointment Schedule
                </h4>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {formatDate(booking.preferredDate)} &bull; {booking.timeSlot}
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {booking.pickupDrop}
                </p>
              </div>

              <div style={{ padding: 18, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Wrench size={17} style={{ color: 'var(--orange-primary)' }} />
                  Selected Services
                </h4>
                {booking.packageName && (
                  <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    Package: {booking.packageName}
                  </p>
                )}
                {booking.additionalServices?.length > 0 && (
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-dark)', marginTop: 4 }}>
                    Services: {booking.additionalServices.join(', ')}
                  </p>
                )}
                {booking.notes && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    Notes: {booking.notes}
                  </p>
                )}
              </div>
            </div>

            <div
              style={{
                background: 'var(--navy-primary)',
                color: 'var(--white)',
                borderRadius: 'var(--radius-md)',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                marginBottom: 24,
              }}
            >
              <div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>
                  Estimated Service Total (Payable After Delivery)
                </div>
                <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.9)' }}>
                  Workshop: {settings.companyName} &bull; {settings.phone}
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.85rem',
                  fontWeight: 800,
                  color: '#FF8A00',
                }}
              >
                {formatCurrency(booking.estimatedAmount)}
              </div>
            </div>

            <div
              className="no-print"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <Button variant="outline-navy" onClick={() => window.print()}>
                <Printer size={17} /> Print Confirmation
              </Button>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  to="/track-booking"
                  state={{ bookingId: booking.id, phone: booking.phone }}
                >
                  <SearchCheck size={17} /> Track Status
                </Button>
                <Button to="/">
                  <Home size={17} /> Back to Homepage
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
