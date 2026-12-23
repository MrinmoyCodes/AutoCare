import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Check, XCircle, Car, Calendar, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  ACTIVE_PROGRESS_STEPS,
  formatCurrency,
  formatDate,
  getStatusVariant,
} from '../utils/helpers';
import { normalizePhone } from '../utils/validation';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';

export default function TrackBooking() {
  const { bookings, settings, updateBookingStatus, showToast } = useApp();
  const location = useLocation();
  const prefill = location.state || {};

  useDocumentTitle(
    `Track Your Booking | ${settings.companyName}`,
    'Check real-time workshop progress of your car service booking using your Booking ID and mobile number.'
  );

  const [bookingIdInput, setBookingIdInput] = useState(prefill.bookingId || '');
  const [phoneInput, setPhoneInput] = useState(prefill.phone || '');
  const [searchedId, setSearchedId] = useState(prefill.bookingId || '');
  const [searchedPhone, setSearchedPhone] = useState(prefill.phone || '');
  const [hasSearched, setHasSearched] = useState(Boolean(prefill.bookingId && prefill.phone));
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    if (prefill.bookingId && prefill.phone) {
      setBookingIdInput(prefill.bookingId);
      setPhoneInput(prefill.phone);
      setSearchedId(prefill.bookingId);
      setSearchedPhone(prefill.phone);
      setHasSearched(true);
    }
  }, [prefill.bookingId, prefill.phone]);

  const foundBooking = hasSearched
    ? bookings.find(
        (b) =>
          b.id.toLowerCase() === searchedId.trim().toLowerCase() &&
          normalizePhone(b.phone) === normalizePhone(searchedPhone)
      )
    : null;

  const handleTrack = (e) => {
    e.preventDefault();
    if (!bookingIdInput.trim() || !phoneInput.trim()) {
      showToast('Please enter both your Booking ID and registered mobile number.', 'error');
      return;
    }
    setSearchedId(bookingIdInput);
    setSearchedPhone(phoneInput);
    setHasSearched(true);
  };

  const fillDemoLookup = (sample) => {
    setBookingIdInput(sample.id);
    setPhoneInput(sample.phone);
    setSearchedId(sample.id);
    setSearchedPhone(sample.phone);
    setHasSearched(true);
  };

  const activeIdx = foundBooking
    ? ACTIVE_PROGRESS_STEPS.indexOf(foundBooking.status)
    : -1;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Track Booking' }]} />
          <h1>Track Your Service Status</h1>
          <p>
            Enter your Booking ID and registered mobile number to view live progress inside our workshop.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {/* Lookup Card */}
          <div className="card" style={{ maxWidth: 820, margin: '0 auto 30px' }}>
            <form onSubmit={handleTrack}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="track-id">Booking ID *</label>
                  <input
                    id="track-id"
                    type="text"
                    className="form-control"
                    placeholder="e.g., AC-2026-101"
                    value={bookingIdInput}
                    onChange={(e) => setBookingIdInput(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="track-phone">Registered Phone Number *</label>
                  <input
                    id="track-phone"
                    type="tel"
                    className="form-control"
                    placeholder="10-digit mobile number"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>Quick Demo:</span>
                  {bookings.slice(0, 2).map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => fillDemoLookup(sample)}
                      style={{
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-light)',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                        color: 'var(--navy-primary)',
                        fontWeight: 600,
                      }}
                    >
                      {sample.id} ({sample.phone})
                    </button>
                  ))}
                </div>

                <Button type="submit">
                  <Search size={17} /> Track Booking
                </Button>
              </div>
            </form>
          </div>

          {/* Results */}
          {hasSearched && !foundBooking && (
            <div className="card" style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center', padding: '40px 24px' }}>
              <h3 style={{ marginBottom: 8 }}>No Matching Booking Found</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                Please verify that both Booking ID (<strong>{searchedId}</strong>) and mobile number match your confirmation receipt.
              </p>
              <Button to="/book-service" variant="outline-navy">
                Create a New Booking
              </Button>
            </div>
          )}

          {foundBooking && (
            <div className="card" style={{ maxWidth: 960, margin: '0 auto' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 14,
                  paddingBottom: 18,
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Booking Reference
                  </span>
                  <h2 style={{ fontSize: '1.5rem' }}>{foundBooking.id}</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span className={`badge badge--${getStatusVariant(foundBooking.status)}`} style={{ fontSize: '0.86rem', padding: '6px 14px' }}>
                    {foundBooking.status}
                  </span>
                  {foundBooking.status !== 'Completed' && foundBooking.status !== 'Cancelled' && (
                    <Button
                      variant="outline-navy"
                      size="sm"
                      style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                      onClick={() => setConfirmCancel(true)}
                    >
                      <XCircle size={15} /> Cancel Booking
                    </Button>
                  )}
                </div>
              </div>

              {/* Visual Progress Tracker */}
              {foundBooking.status === 'Cancelled' ? (
                <div
                  style={{
                    margin: '24px 0',
                    padding: 20,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--danger-bg)',
                    color: 'var(--danger)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    fontWeight: 600,
                  }}
                >
                  <XCircle size={24} />
                  <span>This booking has been cancelled. You can schedule a new appointment anytime.</span>
                </div>
              ) : (
                <div className="tracker-timeline" aria-label="Workshop status timeline">
                  {ACTIVE_PROGRESS_STEPS.map((stage, idx) => {
                    const isDone = idx < activeIdx || foundBooking.status === 'Completed';
                    const isCurrent = idx === activeIdx && foundBooking.status !== 'Completed';
                    return (
                      <div
                        key={stage}
                        className={`tracker-step ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                      >
                        <div className="tracker-step__dot">
                          {isDone ? <Check size={15} /> : idx + 1}
                        </div>
                        <span>{stage}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Summary Metadata */}
              <div className="form-grid-2" style={{ gap: 16 }}>
                <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                    <Car size={17} style={{ color: 'var(--orange-primary)' }} /> Vehicle &amp; Owner
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>
                    <strong>{foundBooking.carBrand} {foundBooking.carModel}</strong> ({foundBooking.registrationNumber})
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Owner: {foundBooking.customerName} &bull; {foundBooking.phone}
                  </p>
                </div>

                <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                    <Calendar size={17} style={{ color: 'var(--orange-primary)' }} /> Schedule &amp; Estimate
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>
                    {formatDate(foundBooking.preferredDate)} &bull; <Clock size={13} style={{ display: 'inline' }} /> {foundBooking.timeSlot}
                  </p>
                  <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--orange-primary)', marginTop: 4 }}>
                    Est. Amount: {formatCurrency(foundBooking.estimatedAmount)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <ConfirmDialog
        isOpen={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onConfirm={() => {
          if (foundBooking) updateBookingStatus(foundBooking.id, 'Cancelled');
        }}
        title="Cancel Service Booking"
        message={`Are you sure you want to cancel booking ${foundBooking?.id}?`}
        confirmLabel="Yes, Cancel Booking"
      />
    </>
  );
}
