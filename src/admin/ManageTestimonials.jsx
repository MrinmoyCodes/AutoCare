import { useState } from 'react';
import { Plus, Pencil, Trash2, Star, Check, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { IMAGES } from '../assets';
import { resolveImageSrc } from '../utils/imageResolver';
import Button from '../components/Button';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';

const AVATAR_PRESETS = [
  { label: 'Avatar 1', url: IMAGES.customer1 },
  { label: 'Avatar 2', url: IMAGES.customer2 },
  { label: 'Avatar 3', url: IMAGES.customer3 },
  { label: 'Avatar 4', url: IMAGES.customer4 },
];

const EMPTY_TESTIMONIAL = {
  name: '',
  vehicle: '',
  rating: 5,
  quote: '',
  avatar: IMAGES.customer1,
  enabled: true,
};

export default function ManageTestimonials() {
  const {
    testimonials,
    settings,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    showToast,
  } = useApp();

  useDocumentTitle(`Manage Testimonials | ${settings.companyName} Admin`);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_TESTIMONIAL);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_TESTIMONIAL);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      vehicle: item.vehicle || '',
      rating: item.rating || 5,
      quote: item.quote,
      avatar: item.avatar || IMAGES.customer1,
      enabled: item.enabled !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) {
      showToast('Please enter customer name and review quote.', 'error');
      return;
    }
    try {
      if (editingId) {
        await updateTestimonial(editingId, form);
      } else {
        await addTestimonial(form);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('[ManageTestimonials] Save failed:', err);
      showToast('Could not save testimonial to Firestore.', 'error');
    }
  };

  return (
    <div className="card">
      <div className="admin-toolbar">
        <div>
          <h3 style={{ fontSize: '1.2rem' }}>Customer Testimonials ({testimonials.length})</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Add, edit, delete, or toggle visibility of customer reviews shown on the public site.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus size={17} /> Add Testimonial
        </Button>
      </div>

      <div className="table-responsive desktop-only-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Rating</th>
              <th>Review Quote</th>
              <th>Visibility</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => {
              const isEnabled = t.enabled !== false;
              return (
                <tr key={t.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img
                        src={resolveImageSrc(t.avatar, t.imageKey, IMAGES.customer1)}
                        alt={t.name}
                        style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 700 }}>{t.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.vehicle}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="testimonial-stars">
                      {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#FF6900" stroke="#FF6900" />
                      ))}
                    </div>
                  </td>
                  <td style={{ maxWidth: 340, fontSize: '0.85rem' }}>&ldquo;{t.quote}&rdquo;</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => updateTestimonial(t.id, { enabled: !isEnabled })}
                      className={`badge ${isEnabled ? 'badge--success' : 'badge--warning'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                    >
                      {isEnabled ? <Eye size={13} /> : <EyeOff size={13} />}
                      {isEnabled ? 'Enabled' : 'Hidden'}
                    </button>
                  </td>
                  <td>
                    <div className="admin-action-btns">
                      <button type="button" className="icon-btn" title="Edit" onClick={() => openEdit(t)}>
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        title="Delete"
                        onClick={() => setDeleteTarget(t)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mobile-only-cards">
        {testimonials.map((t) => {
          const isEnabled = t.enabled !== false;
          return (
            <div key={t.id} className="mobile-record-card">
              <div className="mobile-record-card__head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={resolveImageSrc(t.avatar, t.imageKey, IMAGES.customer1)}
                    alt={t.name}
                    style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>{t.name}</strong>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{t.vehicle}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateTestimonial(t.id, { enabled: !isEnabled })}
                  className={`badge ${isEnabled ? 'badge--success' : 'badge--warning'}`}
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  {isEnabled ? <Eye size={13} /> : <EyeOff size={13} />}
                  {isEnabled ? 'Enabled' : 'Hidden'}
                </button>
              </div>
              <div className="testimonial-stars">
                {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="#FF6900" stroke="#FF6900" />
                ))}
              </div>
              <p style={{ fontSize: '0.84rem', fontStyle: 'italic' }}>&ldquo;{t.quote}&rdquo;</p>
              <div className="mobile-record-card__actions">
                <Button variant="outline-navy" size="sm" onClick={() => openEdit(t)}>
                  <Pencil size={14} /> Edit
                </Button>
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  style={{ marginLeft: 'auto' }}
                  title="Delete"
                  onClick={() => setDeleteTarget(t)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Customer Testimonial'}
        footer={
          <>
            <Button variant="outline-navy" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Check size={16} /> Save Testimonial
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave}>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Customer Name *</label>
              <input
                type="text"
                className="form-control"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Car Model</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., Honda City"
                value={form.vehicle}
                onChange={(e) => setForm((f) => ({ ...f, vehicle: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Rating (1 to 5)</label>
              <select
                className="form-control"
                value={form.rating}
                onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Preset Avatar</label>
              <select
                className="form-control"
                value={form.avatar}
                onChange={(e) => setForm((f) => ({ ...f, avatar: e.target.value }))}
              >
                {AVATAR_PRESETS.map((av) => (
                  <option key={av.label} value={av.url}>
                    {av.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Review Quote *</label>
            <textarea
              rows={3}
              className="form-control"
              value={form.quote}
              onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
              required
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.88rem' }}>
            <input
              type="checkbox"
              checked={form.enabled}
              onChange={(e) => setForm((f) => ({ ...f, enabled: e.target.checked }))}
            />
            <span>Display publicly on website</span>
          </label>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteTestimonial(deleteTarget.id);
        }}
        title="Delete Testimonial"
        message={`Delete testimonial from "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
