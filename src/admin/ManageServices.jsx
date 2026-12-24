import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Clock, Check, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { IMAGES } from '../assets';
import { formatCurrency } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import Button from '../components/Button';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY_SERVICE = {
  title: '',
  category: 'Periodic Maintenance',
  iconKey: 'general',
  price: 1499,
  duration: '1.5 Hours',
  image: IMAGES.serviceGeneral,
  shortDescription: '',
  fullDescription: '',
  problemsText: '',
  includedText: '',
  benefitsText: '',
};

const ICON_OPTIONS = ['general', 'oil', 'brake', 'battery', 'ac', 'tire', 'engine', 'suspension'];

const IMAGE_PRESETS = [
  { label: 'General Service', url: IMAGES.serviceGeneral },
  { label: 'Oil & Filter', url: IMAGES.serviceOil },
  { label: 'Brake Repair', url: IMAGES.serviceBrake },
  { label: 'Battery Replacement', url: IMAGES.serviceBattery },
  { label: 'AC Repair', url: IMAGES.serviceAc },
  { label: 'Tire & Wheel', url: IMAGES.serviceTire },
  { label: 'Engine Diagnostics', url: IMAGES.serviceEngine },
  { label: 'Suspension Repair', url: IMAGES.serviceSuspension },
];

export default function ManageServices() {
  const {
    services,
    packages,
    settings,
    addService,
    updateService,
    deleteService,
    updatePackages,
    showToast,
  } = useApp();

  useDocumentTitle(`Manage Services & Pricing | ${settings.companyName} Admin`);

  const [tab, setTab] = useState('services');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Editable packages state synced with Firestore updates
  const [editablePackages, setEditablePackages] = useState(() =>
    packages.map((p) => ({
      ...p,
      featuresText: (p.features || []).join('\n'),
    }))
  );

  useEffect(() => {
    setEditablePackages(
      packages.map((p) => ({
        ...p,
        featuresText: (p.features || []).join('\n'),
      }))
    );
  }, [packages]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setModalOpen(true);
  };

  const openEditModal = (srv) => {
    setEditingId(srv.id);
    setForm({
      title: srv.title,
      category: srv.category,
      iconKey: srv.iconKey || 'general',
      price: srv.price,
      duration: srv.duration,
      image: srv.image,
      shortDescription: srv.shortDescription,
      fullDescription: srv.fullDescription || srv.shortDescription,
      problemsText: (srv.problems || []).join('\n'),
      includedText: (srv.included || []).join('\n'),
      benefitsText: (srv.benefits || []).join('\n'),
    });
    setModalOpen(true);
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim()) {
      showToast('Please provide a service title and short description.', 'error');
      return;
    }

    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      iconKey: form.iconKey,
      price: Number(form.price) || 999,
      duration: form.duration.trim() || '1 Hour',
      image: form.image.trim() || IMAGES.serviceGeneral,
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim() || form.shortDescription.trim(),
      problems: form.problemsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      included: form.includedText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: form.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      relatedSlugs: [],
    };

    try {
      if (editingId) {
        await updateService(editingId, payload);
      } else {
        await addService(payload);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('[ManageServices] Save failed:', err);
      showToast('Could not save service to Firestore.', 'error');
    }
  };

  const handleSavePackages = async () => {
    const formatted = editablePackages.map((p) => ({
      id: p.id,
      name: p.name.trim(),
      subtitle: p.subtitle.trim(),
      price: Number(p.price) || 999,
      featured: Boolean(p.featured),
      features: p.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
    }));
    try {
      await updatePackages(formatted);
    } catch (err) {
      console.error('[ManageServices] Save packages failed:', err);
      showToast('Could not save package pricing to Firestore.', 'error');
    }
  };

  return (
    <div className="card">
      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab ${tab === 'services' ? 'active' : ''}`}
          onClick={() => setTab('services')}
        >
          Individual Services ({services.length})
        </button>
        <button
          type="button"
          className={`admin-tab ${tab === 'packages' ? 'active' : ''}`}
          onClick={() => setTab('packages')}
        >
          Service Packages &amp; Pricing ({packages.length})
        </button>
      </div>

      {tab === 'services' && (
        <>
          <div className="admin-toolbar">
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Manage Services</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Add, edit, or delete services. Changes reflect immediately on Home, Services, and Booking pages.
              </p>
            </div>
            <Button onClick={openAddModal}>
              <Plus size={17} /> Add New Service
            </Button>
          </div>

          <div className="table-responsive desktop-only-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Starting Price</th>
                  <th>Est. Duration</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((srv) => (
                  <tr key={srv.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img
                          src={resolveImageSrc(srv.image, srv.imageKey)}
                          alt={srv.title}
                          style={{ width: 58, height: 42, borderRadius: 8, objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--navy-primary)' }}>{srv.title}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: 320 }}>
                            {srv.shortDescription}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge--info">{srv.category}</span>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--orange-primary)', whiteSpace: 'nowrap' }}>
                      {formatCurrency(srv.price)}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.85rem' }}>
                        <Clock size={14} /> {srv.duration}
                      </span>
                    </td>
                    <td>
                      <div className="admin-action-btns">
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit service"
                          onClick={() => openEditModal(srv)}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn icon-btn--danger"
                          title="Delete service"
                          onClick={() => setDeleteTarget(srv)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-only-cards">
            {services.map((srv) => (
              <div key={srv.id} className="mobile-record-card">
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img
                    src={resolveImageSrc(srv.image, srv.imageKey)}
                    alt={srv.title}
                    style={{ width: 64, height: 48, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <strong style={{ color: 'var(--navy-primary)', display: 'block' }}>{srv.title}</strong>
                    <span className="badge badge--info" style={{ marginTop: 4 }}>{srv.category}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{srv.shortDescription}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
                  <strong style={{ color: 'var(--orange-primary)' }}>{formatCurrency(srv.price)}</strong>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={13} /> {srv.duration}
                  </span>
                </div>
                <div className="mobile-record-card__actions">
                  <Button variant="outline-navy" size="sm" onClick={() => openEditModal(srv)}>
                    <Pencil size={14} /> Edit
                  </Button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    style={{ marginLeft: 'auto' }}
                    title="Delete service"
                    onClick={() => setDeleteTarget(srv)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'packages' && (
        <div>
          <div className="admin-toolbar">
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Edit Service Packages &amp; Prices</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Update pricing and included items for the 3 flagship packages shown on Home and Pricing pages.
              </p>
            </div>
            <Button onClick={handleSavePackages}>
              <Save size={16} /> Save Package Pricing
            </Button>
          </div>

          <div className="pricing-grid">
            {editablePackages.map((pkg, idx) => (
              <div key={pkg.id} className="card" style={{ borderColor: pkg.featured ? 'var(--orange-primary)' : undefined }}>
                <div className="form-group">
                  <label>Package Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pkg.name}
                    onChange={(e) => {
                      const next = [...editablePackages];
                      next[idx] = { ...pkg, name: e.target.value };
                      setEditablePackages(next);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Subtitle</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pkg.subtitle}
                    onChange={(e) => {
                      const next = [...editablePackages];
                      next[idx] = { ...pkg, subtitle: e.target.value };
                      setEditablePackages(next);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={pkg.price}
                    onChange={(e) => {
                      const next = [...editablePackages];
                      next[idx] = { ...pkg, price: e.target.value };
                      setEditablePackages(next);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Included Features (one per line)</label>
                  <textarea
                    rows={5}
                    className="form-control"
                    value={pkg.featuresText}
                    onChange={(e) => {
                      const next = [...editablePackages];
                      next[idx] = { ...pkg, featuresText: e.target.value };
                      setEditablePackages(next);
                    }}
                  />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={pkg.featured}
                    onChange={(e) => {
                      const next = editablePackages.map((item, i) => ({
                        ...item,
                        featured: i === idx ? e.target.checked : false,
                      }));
                      setEditablePackages(next);
                    }}
                  />
                  <span>Mark as &ldquo;Most Popular&rdquo;</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Service Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Service' : 'Add New Service'}
        footer={
          <>
            <Button variant="outline-navy" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSaveService}>
              <Check size={16} /> {editingId ? 'Update Service' : 'Create Service'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveService}>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Service Title *</label>
              <input
                type="text"
                className="form-control"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                className="form-control"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Starting Price (₹)</label>
              <input
                type="number"
                className="form-control"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Estimated Duration</label>
              <input
                type="text"
                className="form-control"
                value={form.duration}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Icon Style</label>
              <select
                className="form-control"
                value={form.iconKey}
                onChange={(e) => setForm((f) => ({ ...f, iconKey: e.target.value }))}
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Quick Preset Image</label>
              <select
                className="form-control"
                value=""
                onChange={(e) => {
                  if (e.target.value) setForm((f) => ({ ...f, image: e.target.value }));
                }}
              >
                <option value="">Choose preset image...</option>
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.label} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              className="form-control"
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>Short Description *</label>
            <textarea
              rows={2}
              className="form-control"
              value={form.shortDescription}
              onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label>Full Description</label>
            <textarea
              rows={3}
              className="form-control"
              value={form.fullDescription}
              onChange={(e) => setForm((f) => ({ ...f, fullDescription: e.target.value }))}
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>What&apos;s Included (one per line)</label>
              <textarea
                rows={3}
                className="form-control"
                value={form.includedText}
                onChange={(e) => setForm((f) => ({ ...f, includedText: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Common Problems (one per line)</label>
              <textarea
                rows={3}
                className="form-control"
                value={form.problemsText}
                onChange={(e) => setForm((f) => ({ ...f, problemsText: e.target.value }))}
              />
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteService(deleteTarget.id);
        }}
        title="Delete Service"
        message={`Delete "${deleteTarget?.title}"? It will no longer appear on the public Services page.`}
        confirmLabel="Delete Service"
      />
    </div>
  );
}
