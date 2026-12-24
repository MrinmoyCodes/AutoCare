import { useState, useMemo } from 'react';
import { Search, History } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatCurrency, formatDate, getStatusVariant } from '../utils/helpers';
import { normalizePhone } from '../utils/validation';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function ManageCustomers() {
  const { customers, bookings, settings } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useDocumentTitle(`Manage Customers | ${settings.companyName} Admin`);

  const mergedCustomers = useMemo(() => {
    const byPhone = new Map();
    customers.forEach((c) => {
      byPhone.set(normalizePhone(c.phone), c);
    });
    bookings.forEach((b) => {
      const p = normalizePhone(b.phone);
      if (p && !byPhone.has(p)) {
        byPhone.set(p, {
          id: b.customerId || `CUST_${p}`,
          name: b.customerName,
          email: b.email,
          phone: p,
          address: b.address,
          city: b.city,
          pinCode: b.pinCode,
          createdAt: String(b.createdAt || '').split('T')[0],
        });
      }
    });
    return Array.from(byPhone.values());
  }, [customers, bookings]);

  const customerStats = useMemo(() => {
    const map = {};
    mergedCustomers.forEach((c) => {
      const cPhone = normalizePhone(c.phone);
      const history = bookings.filter(
        (b) => b.customerId === c.id || normalizePhone(b.phone) === cPhone
      );
      const totalSpend = history
        .filter((b) => b.status !== 'Cancelled')
        .reduce((sum, b) => sum + (Number(b.estimatedAmount) || 0), 0);
      map[c.id] = { history, totalSpend };
    });
    return map;
  }, [mergedCustomers, bookings]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedCustomers.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        (c.city || '').toLowerCase().includes(q)
      );
    });
  }, [mergedCustomers, search]);

  const selectedHistory = selectedCustomer
    ? customerStats[selectedCustomer.id]?.history || []
    : [];

  return (
    <div className="card">
      <div className="admin-toolbar">
        <div>
          <h3 style={{ fontSize: '1.2rem' }}>Customer Directory ({filtered.length})</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            View customer contact info and complete vehicle service booking history.
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: 260 }}>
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
            placeholder="Search name, phone, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive desktop-only-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Bookings</th>
              <th>Total Spend</th>
              <th>History</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((c) => {
                const stats = customerStats[c.id] || { history: [], totalSpend: 0 };
                return (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 700, color: 'var(--navy-primary)', whiteSpace: 'nowrap' }}>{c.id}</td>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td>
                      <div>{c.phone}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.email}</div>
                    </td>
                    <td style={{ fontSize: '0.84rem', maxWidth: 220 }}>
                      {c.address}, {c.city} – {c.pinCode}
                    </td>
                    <td>
                      <span className="badge badge--info">{stats.history.length} Bookings</span>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--orange-primary)', whiteSpace: 'nowrap' }}>
                      {formatCurrency(stats.totalSpend)}
                    </td>
                    <td>
                      <Button
                        variant="outline-navy"
                        size="sm"
                        onClick={() => setSelectedCustomer(c)}
                      >
                        <History size={14} /> View History
                      </Button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>
                  No customers match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mobile-only-cards">
        {filtered.length > 0 ? (
          filtered.map((c) => {
            const stats = customerStats[c.id] || { history: [], totalSpend: 0 };
            return (
              <div key={c.id} className="mobile-record-card">
                <div className="mobile-record-card__head">
                  <strong style={{ color: 'var(--navy-primary)' }}>{c.name}</strong>
                  <span className="badge badge--info">{stats.history.length} Bookings</span>
                </div>
                <div className="mobile-record-card__meta">
                  <div>{c.id} &bull; {c.phone}</div>
                  <div>{c.email}</div>
                  <div>{c.address}, {c.city} – {c.pinCode}</div>
                  <div style={{ fontWeight: 700, color: 'var(--orange-primary)' }}>
                    Total Spend: {formatCurrency(stats.totalSpend)}
                  </div>
                </div>
                <div className="mobile-record-card__actions">
                  <Button variant="outline-navy" size="sm" block onClick={() => setSelectedCustomer(c)}>
                    <History size={14} /> View Booking History
                  </Button>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>
            No customers match your search.
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        title={`Booking History — ${selectedCustomer?.name || ''}`}
        footer={
          <Button variant="outline-navy" size="sm" onClick={() => setSelectedCustomer(null)}>
            Close
          </Button>
        }
      >
        {selectedHistory.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {selectedHistory.map((b) => (
              <div
                key={b.id}
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-light)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong>{b.id} &bull; {b.carBrand} {b.carModel}</strong>
                  <span className={`badge badge--${getStatusVariant(b.status)}`}>{b.status}</span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Date: {formatDate(b.preferredDate)} ({b.timeSlot}) &bull; Reg: {b.registrationNumber}
                </div>
                <div style={{ fontSize: '0.86rem', marginTop: 4 }}>
                  {b.packageName ? `${b.packageName} ` : ''}
                  {b.additionalServices?.length ? `+ ${b.additionalServices.join(', ')}` : ''}
                </div>
                <div style={{ fontWeight: 700, color: 'var(--orange-primary)', marginTop: 4 }}>
                  {formatCurrency(b.estimatedAmount)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 18 }}>
            No bookings found for this customer yet.
          </p>
        )}
      </Modal>
    </div>
  );
}
