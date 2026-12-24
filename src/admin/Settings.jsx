import { useState, useEffect } from 'react';
import { Save, Download, Upload, RotateCcw, Mail, Bell, Database } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { downloadFile, formatDate, getTodayISO } from '../utils/helpers';
import Button from '../components/Button';

export default function Settings() {
  const {
    settings,
    contactMessages,
    newsletterSubscribers,
    updateSettings,
    exportFirestoreDataToJSON,
    seedDemoData,
    showToast,
  } = useApp();

  useDocumentTitle(`Website Settings & Backup | ${settings.companyName} Admin`);

  const [tab, setTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    companyName: settings.companyName || 'AutoCare',
    tagline: settings.tagline || 'Car Service & Repair',
    email: settings.email || '',
    phone: settings.phone || '',
    address: settings.address || '',
    city: settings.city || '',
    businessHours: settings.businessHours || '',
    logoUrl: settings.logoUrl || '',
    facebook: settings.socialLinks?.facebook || '',
    instagram: settings.socialLinks?.instagram || '',
    youtube: settings.socialLinks?.youtube || '',
    linkedin: settings.socialLinks?.linkedin || '',
  });

  useEffect(() => {
    setForm({
      companyName: settings.companyName || 'AutoCare',
      tagline: settings.tagline || 'Car Service & Repair',
      email: settings.email || '',
      phone: settings.phone || '',
      address: settings.address || '',
      city: settings.city || '',
      businessHours: settings.businessHours || '',
      logoUrl: settings.logoUrl || '',
      facebook: settings.socialLinks?.facebook || '',
      instagram: settings.socialLinks?.instagram || '',
      youtube: settings.socialLinks?.youtube || '',
      linkedin: settings.socialLinks?.linkedin || '',
    });
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await updateSettings({
        companyName: form.companyName.trim() || 'AutoCare',
        tagline: form.tagline.trim() || 'Car Service & Repair',
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        businessHours: form.businessHours.trim(),
        logoUrl: form.logoUrl.trim(),
        socialLinks: {
          facebook: form.facebook.trim(),
          instagram: form.instagram.trim(),
          youtube: form.youtube.trim(),
          linkedin: form.linkedin.trim(),
        },
      });
    } catch (err) {
      console.error('[Settings] Save failed:', err);
      showToast('Failed to save settings to Firestore.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 700 * 1024) {
      showToast('Please pick a logo image smaller than 700 KB for Firestore storage.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, logoUrl: String(reader.result || '') }));
      showToast('Logo loaded! Click "Save Settings" to apply.', 'info');
    };
    reader.readAsDataURL(file);
  };

  const handleExportBackup = () => {
    const json = exportFirestoreDataToJSON();
    downloadFile(json, `autocare-firestore-backup-${getTodayISO()}.json`, 'application/json');
    showToast('Cloud Firestore backup exported to JSON!', 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="card">
        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${tab === 'general' ? 'active' : ''}`}
            onClick={() => setTab('general')}
          >
            Company &amp; Contact Settings
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === 'inbox' ? 'active' : ''}`}
            onClick={() => setTab('inbox')}
          >
            Contact Messages ({contactMessages.length}) &amp; Subscribers ({newsletterSubscribers.length})
          </button>
        </div>

        {tab === 'general' && (
          <form onSubmit={handleSave}>
            <div className="admin-toolbar">
              <div>
                <h3 style={{ fontSize: '1.15rem' }}>Website Branding &amp; Contact Configuration</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Changes update the public Header, TopBar, Contact Page, and Footer immediately.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Button type="button" variant="outline-navy" onClick={() => seedDemoData()}>
                  <Database size={16} /> Sync Demo Data
                </Button>
                <Button type="button" variant="outline-navy" onClick={handleExportBackup}>
                  <Download size={16} /> Export JSON Backup
                </Button>
                <Button type="submit" disabled={saving}>
                  <Save size={16} /> {saving ? 'Saving...' : 'Save Settings'}
                </Button>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.companyName}
                  onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tagline</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.tagline}
                  onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Contact Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Support Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>City Label (Header)</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.city}
                  onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Business Hours</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.businessHours}
                  onChange={(e) => setForm((f) => ({ ...f, businessHours: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Full Workshop Address</label>
              <input
                type="text"
                className="form-control"
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              />
            </div>

            {/* Logo Config */}
            <div
              style={{
                padding: 18,
                background: 'var(--bg-light)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 20,
              }}
            >
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 10 }}>
                Custom Logo URL or Upload (leave blank for built-in AutoCare emblem)
              </label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="text"
                  className="form-control"
                  style={{ flex: 1, minWidth: 220, background: '#fff' }}
                  placeholder="https://... or upload logo image"
                  value={form.logoUrl}
                  onChange={(e) => setForm((f) => ({ ...f, logoUrl: e.target.value }))}
                />
                <label className="btn btn-outline-navy btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={15} /> Upload File
                  <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
                </label>
                {form.logoUrl && (
                  <Button
                    type="button"
                    variant="outline-navy"
                    size="sm"
                    onClick={() => setForm((f) => ({ ...f, logoUrl: '' }))}
                  >
                    <RotateCcw size={15} /> Use Default Logo
                  </Button>
                )}
              </div>
            </div>

            <h4 style={{ marginBottom: 12 }}>Social Media Links</h4>
            <div className="form-grid-2">
              <div className="form-group">
                <label>Facebook URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={form.facebook}
                  onChange={(e) => setForm((f) => ({ ...f, facebook: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Instagram URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={form.instagram}
                  onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>YouTube URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={form.youtube}
                  onChange={(e) => setForm((f) => ({ ...f, youtube: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>LinkedIn URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={form.linkedin}
                  onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))}
                />
              </div>
            </div>
          </form>
        )}

        {tab === 'inbox' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Mail size={18} style={{ color: 'var(--orange-primary)' }} />
                Submitted Contact Messages ({contactMessages.length})
              </h4>
              <div className="table-responsive desktop-only-table">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Sender</th>
                      <th>Subject &amp; Message</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contactMessages.map((msg) => (
                      <tr key={msg.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{msg.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {msg.email} &bull; {msg.phone}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{msg.subject}</div>
                          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{msg.message}</div>
                        </td>
                        <td style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{formatDate(msg.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mobile-only-cards">
                {contactMessages.map((msg) => (
                  <div key={msg.id} className="mobile-record-card">
                    <div className="mobile-record-card__head">
                      <strong>{msg.name}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{formatDate(msg.createdAt)}</span>
                    </div>
                    <div className="mobile-record-card__meta">
                      <div>{msg.email} &bull; {msg.phone}</div>
                      <div style={{ fontWeight: 600, color: 'var(--navy-primary)' }}>{msg.subject}</div>
                      <div>{msg.message}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Bell size={18} style={{ color: 'var(--orange-primary)' }} />
                Newsletter Subscribers ({newsletterSubscribers.length})
              </h4>
              <div className="table-responsive desktop-only-table">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Email</th>
                      <th>Subscribed On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsletterSubscribers.map((sub) => (
                      <tr key={sub.id}>
                        <td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{sub.id}</td>
                        <td>{sub.email}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>{formatDate(sub.subscribedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mobile-only-cards">
                {newsletterSubscribers.map((sub) => (
                  <div key={sub.id} className="mobile-record-card">
                    <div className="mobile-record-card__head">
                      <strong style={{ fontSize: '0.84rem' }}>{sub.email}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{formatDate(sub.subscribedAt)}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{sub.id}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
