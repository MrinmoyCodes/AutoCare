import { useState, useMemo } from 'react';
import { Search, Eye, Trash2, XCircle, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  BOOKING_STATUSES,
  formatCurrency,
  formatDate,
  getStatusVariant,
} from '../utils/helpers';
import Button from '../components/Button';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';

export default function ManageBookings() {
  const { bookings, settings, updateBookingStatus, resendBookingEmail, deleteBooking, showToast } = useApp();

  useDocumentTitle(`Manage Bookings | ${settings.companyName} Admin`);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [sendingEmailId, setSendingEmailId] = useState('');

  const handleResendEmail = async (bookingId) => {
    if (sendingEmailId) return;
    setSendingEmailId(bookingId);
    try {
      await resendBookingEmail(bookingId);
    } finally {
      setSendingEmailId('');
    }
  };

  const handleStatusChange = async (bookingId, nextStatus) => {
    try {
      await updateBookingStatus(bookingId, nextStatus);
    } catch (err) {
      console.error('[ManageBookings] Status update failed:', err);
      showToast(err?.message || 'Could not update booking status. Please try again.', 'error');
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchDate = !dateFilter || b.preferredDate === dateFilter;
      const matchSearch =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.phone.includes(q) ||
        b.carBrand.toLowerCase().includes(q) ||
        b.carModel.toLowerCase().includes(q) ||
        b.registrationNumber.toLowerCase().includes(q);
      return matchStatus && matchDate && matchSearch;
    });
  }, [bookings, search, statusFilter, dateFilter]);

  return (
    <div className="card">
      <div className="admin-toolbar">
        <div>
          <h3 style={{ fontSize: '1.2rem' }}>All Service Bookings ({filtered.length})</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Search, filter, update workshop statuses, cancel, or remove booking records.
          </p>
        </div>

        <div className="admin-filters">
          <div style={{ position: 'relative', minWidth: 220 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: 34, height: 40 }}
              placeholder="Search ID, customer, car..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-control"
            style={{ width: 'auto', height: 40 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            {BOOKING_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="form-control"
            style={{ width: 'auto', height: 40 }}
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by preferred date"
          />

          {(search || statusFilter !== 'All' || dateFilter) && (
            <Button
              variant="outline-navy"
              size="sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setDateFilter('');
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      <div className="table-responsive desktop-only-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Schedule</th>
              <th>Services</th>
              <th>Estimate</th>
              <th>Update Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, color: 'var(--navy-primary)', whiteSpace: 'nowrap' }}>{b.id}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{b.customerName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.phone}</div>
                  </td>
                  <td>
                    <div>{b.carBrand} {b.carModel}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.registrationNumber}</div>
                  </td>
                  <td>
                    <div>{formatDate(b.preferredDate)}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.timeSlot}</div>
                  </td>
                  <td style={{ maxWidth: 165, fontSize: '0.8rem' }}>
                    {b.packageName && <div><strong>{b.packageName}</strong></div>}
                    {b.additionalServices?.length > 0 && (
                      <div style={{ color: 'var(--text-muted)' }}>
                        {b.additionalServices.join(', ')}
                      </div>
                    )}
                  </td>
                  <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatCurrency(b.estimatedAmount)}</td>
                  <td>
                    <select
                      className="form-control"
                      style={{ height: 34, fontSize: '0.8rem', minWidth: 146, padding: '0 8px' }}
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      aria-label={`Status for ${b.id}`}
                    >
                      {BOOKING_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="admin-action-btns">
                      <button
                        type="button"
                        className="icon-btn"
                        title="View details"
                        onClick={() => setSelectedBooking(b)}
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        title="Send booking status email"
                        disabled={sendingEmailId === b.id}
                        onClick={() => handleResendEmail(b.id)}
                      >
                        <Mail size={15} />
                      </button>
                      {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                        <button
                          type="button"
                          className="icon-btn"
                          title="Cancel booking"
                          onClick={() => handleStatusChange(b.id, 'Cancelled')}
                        >
                          <XCircle size={15} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        title="Delete booking"
                        onClick={() => setDeleteTarget(b)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>
                  No bookings match your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="mobile-only-cards">
        {filtered.length > 0 ? (
          filtered.map((b) => (
            <div key={b.id} className="mobile-record-card">
              <div className="mobile-record-card__head">
                <strong style={{ color: 'var(--navy-primary)', fontSize: '0.96rem' }}>{b.id}</strong>
                <span className={`badge badge--${getStatusVariant(b.status)}`}>{b.status}</span>
              </div>

              <div className="mobile-record-card__meta">
                <div>
                  <strong style={{ color: 'var(--text-dark)' }}>{b.customerName}</strong> &bull; {b.phone}
                </div>
                <div>
                  {b.carBrand} {b.carModel} ({b.registrationNumber})
                </div>
                <div>
                  {formatDate(b.preferredDate)} &bull; {b.timeSlot}
                </div>
                <div>
                  {b.packageName ? <strong>{b.packageName}</strong> : ''}
                  {b.packageName && b.additionalServices?.length ? ' + ' : ''}
                  {b.additionalServices?.join(', ')}
                </div>
                <div style={{ fontWeight: 700, color: 'var(--orange-primary)', fontSize: '0.95rem', marginTop: 2 }}>
                  {formatCurrency(b.estimatedAmount)}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 4 }}>
                <label style={{ fontSize: '0.76rem', marginBottom: 4 }}>Update Status</label>
                <select
                  className="form-control"
                  style={{ height: 38, fontSize: '0.84rem', background: '#fff' }}
                  value={b.status}
                  onChange={(e) => handleStatusChange(b.id, e.target.value)}
                >
                  {BOOKING_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mobile-record-card__actions">
                <Button variant="outline-navy" size="sm" onClick={() => setSelectedBooking(b)}>
                  <Eye size={14} /> Details
                </Button>
                <Button
                  variant="outline-navy"
                  size="sm"
                  disabled={sendingEmailId === b.id}
                  onClick={() => handleResendEmail(b.id)}
                >
                  <Mail size={14} /> {sendingEmailId === b.id ? 'Sending...' : 'Email'}
                </Button>
                {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                  <Button
                    variant="outline-navy"
                    size="sm"
                    onClick={() => handleStatusChange(b.id, 'Cancelled')}
                  >
                    <XCircle size={14} /> Cancel
                  </Button>
                )}
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  style={{ marginLeft: 'auto' }}
                  title="Delete booking"
                  onClick={() => setDeleteTarget(b)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>
            No bookings match your search criteria.
          </div>
        )}
      </div>

      {/* View Booking Details Modal */}
      <Modal
        isOpen={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        title={`Booking Details — ${selectedBooking?.id || ''}`}
        footer={
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            {selectedBooking && (
              <Button
                variant="secondary"
                size="sm"
                disabled={sendingEmailId === selectedBooking.id}
                onClick={() => handleResendEmail(selectedBooking.id)}
              >
                <Mail size={14} />{' '}
                {sendingEmailId === selectedBooking.id ? 'Sending Email...' : 'Send Status Email'}
              </Button>
            )}
            <Button variant="outline-navy" size="sm" onClick={() => setSelectedBooking(null)}>
              Close
            </Button>
          </div>
        }
      >
        {selectedBooking && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Current Status</span>
              <span className={`badge badge--${getStatusVariant(selectedBooking.status)}`}>
                {selectedBooking.status}
              </span>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Customer:</strong> {selectedBooking.customerName} ({selectedBooking.phone} &bull; {selectedBooking.email})
              <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginTop: 4 }}>
                {selectedBooking.address}, {selectedBooking.city} – {selectedBooking.pinCode}
              </div>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Vehicle:</strong> {selectedBooking.carBrand} {selectedBooking.carModel} ({selectedBooking.manufacturingYear}, {selectedBooking.fuelType})
              <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginTop: 4 }}>
                Reg No: {selectedBooking.registrationNumber}
              </div>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-light)', borderRadius: 'var(--radius-md)' }}>
              <strong>Appointment:</strong> {formatDate(selectedBooking.preferredDate)} &bull; {selectedBooking.timeSlot}
              <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginTop: 4 }}>
                {selectedBooking.pickupDrop}
              </div>
            </div>
            <div style={{ padding: 14, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <div><strong>Package:</strong> {selectedBooking.packageName || 'None'}</div>
              <div><strong>Additional Services:</strong> {selectedBooking.additionalServices?.join(', ') || 'None'}</div>
              {selectedBooking.notes && <div style={{ marginTop: 4 }}><strong>Notes:</strong> {selectedBooking.notes}</div>}
              <div style={{ marginTop: 8, fontSize: '1.05rem', fontWeight: 700, color: 'var(--orange-primary)' }}>
                Estimated Total: {formatCurrency(selectedBooking.estimatedAmount)}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteBooking(deleteTarget.id);
        }}
        title="Delete Booking"
        message={`Permanently delete booking ${deleteTarget?.id} for ${deleteTarget?.customerName}? This action cannot be undone.`}
        confirmLabel="Delete Booking"
      />
    </div>
  );
}
