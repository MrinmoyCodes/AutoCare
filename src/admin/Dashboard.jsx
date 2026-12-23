import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  Users,
  IndianRupee,
  ArrowRight,
  Mail,
  Bell,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatCurrency, formatDate, getStatusVariant } from '../utils/helpers';
import Button from '../components/Button';

export default function Dashboard() {
  const {
    bookings,
    customers,
    contactMessages,
    newsletterSubscribers,
    settings,
  } = useApp();

  useDocumentTitle(`Admin Overview | ${settings.companyName}`, 'AutoCare administrative dashboard overview.');

  const totalBookings = bookings.length;
  const completedBookings = bookings.filter((b) => b.status === 'Completed').length;
  const pendingBookings = bookings.filter(
    (b) => b.status !== 'Completed' && b.status !== 'Cancelled'
  ).length;
  const estimatedRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + (Number(b.estimatedAmount) || 0), 0);

  const recentBookings = bookings.slice(0, 6);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPI Grid */}
      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-card__top">
            <span className="admin-kpi-card__label">Total Bookings</span>
            <div className="admin-kpi-card__icon">
              <CalendarCheck size={19} />
            </div>
          </div>
          <div className="admin-kpi-card__value">{totalBookings}</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-card__top">
            <span className="admin-kpi-card__label">Pending / Active</span>
            <div className="admin-kpi-card__icon" style={{ background: '#FEF3C7', color: '#D97706' }}>
              <Clock size={19} />
            </div>
          </div>
          <div className="admin-kpi-card__value">{pendingBookings}</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-card__top">
            <span className="admin-kpi-card__label">Completed</span>
            <div className="admin-kpi-card__icon" style={{ background: '#DCFCE7', color: '#16A34A' }}>
              <CheckCircle2 size={19} />
            </div>
          </div>
          <div className="admin-kpi-card__value">{completedBookings}</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-card__top">
            <span className="admin-kpi-card__label">Total Customers</span>
            <div className="admin-kpi-card__icon" style={{ background: '#DBEAFE', color: '#2563EB' }}>
              <Users size={19} />
            </div>
          </div>
          <div className="admin-kpi-card__value">{customers.length}</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-card__top">
            <span className="admin-kpi-card__label">Est. Revenue</span>
            <div className="admin-kpi-card__icon">
              <IndianRupee size={19} />
            </div>
          </div>
          <div className="admin-kpi-card__value">{formatCurrency(estimatedRevenue)}</div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="card">
        <div className="admin-toolbar">
          <div>
            <h3 style={{ fontSize: '1.15rem' }}>Recent Bookings</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Latest customer appointments across all service bays.
            </p>
          </div>
          <Button to="/admin/bookings" size="sm">
            Manage All Bookings <ArrowRight size={15} />
          </Button>
        </div>

        <div className="table-responsive desktop-only-table">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Date &amp; Slot</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.length > 0 ? (
                recentBookings.map((b) => (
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
                    <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatCurrency(b.estimatedAmount)}</td>
                    <td>
                      <span className={`badge badge--${getStatusVariant(b.status)}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No bookings recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mobile-only-cards">
          {recentBookings.length > 0 ? (
            recentBookings.map((b) => (
              <div key={b.id} className="mobile-record-card">
                <div className="mobile-record-card__head">
                  <strong style={{ color: 'var(--navy-primary)' }}>{b.id}</strong>
                  <span className={`badge badge--${getStatusVariant(b.status)}`}>{b.status}</span>
                </div>
                <div className="mobile-record-card__meta">
                  <div>
                    <strong style={{ color: 'var(--text-dark)' }}>{b.customerName}</strong> &bull; {b.phone}
                  </div>
                  <div>{b.carBrand} {b.carModel} ({b.registrationNumber})</div>
                  <div>{formatDate(b.preferredDate)} &bull; {b.timeSlot}</div>
                  <div style={{ fontWeight: 700, color: 'var(--orange-primary)' }}>
                    {formatCurrency(b.estimatedAmount)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              No bookings recorded yet.
            </div>
          )}
        </div>
      </div>

      {/* Contact Messages & Subscribers Activity */}
      <div className="form-grid-2" style={{ gap: 22 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={18} style={{ color: 'var(--orange-primary)' }} />
              Recent Contact Inquiries ({contactMessages.length})
            </h3>
            <Link to="/admin/settings" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--orange-primary)' }}>
              View All
            </Link>
          </div>
          {contactMessages.slice(0, 3).map((msg) => (
            <div
              key={msg.id}
              style={{
                padding: '10px 0',
                borderBottom: '1px solid var(--border-color)',
                fontSize: '0.86rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                <span>{msg.name}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{formatDate(msg.createdAt)}</span>
              </div>
              <div style={{ color: 'var(--navy-primary)', fontWeight: 500 }}>{msg.subject}</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 2 }}>{msg.message}</p>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bell size={18} style={{ color: 'var(--orange-primary)' }} />
              Newsletter Subscribers ({newsletterSubscribers.length})
            </h3>
            <Link to="/admin/settings" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--orange-primary)' }}>
              Manage
            </Link>
          </div>
          {newsletterSubscribers.slice(0, 5).map((sub) => (
            <div
              key={sub.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '9px 0',
                borderBottom: '1px solid var(--border-color)',
                fontSize: '0.86rem',
              }}
            >
              <span style={{ fontWeight: 500 }}>{sub.email}</span>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{formatDate(sub.subscribedAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
