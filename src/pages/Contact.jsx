import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Navigation,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateContactForm } from '../utils/validation';
import { FAQ_ITEMS } from '../utils/seedData';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import FAQAccordion from '../components/FAQAccordion';

export default function Contact() {
  const { settings, submitContactMessage, showToast } = useApp();
  const socials = settings?.socialLinks || {};

  useDocumentTitle(
    `Contact Us | ${settings.companyName}`,
    'Reach AutoCare for car servicing bookings, fleet inquiries, doorstep pickup support, and workshop directions.'
  );

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const errs = validateContactForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      showToast('Please correct the errors in the contact form.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await submitContactMessage(form);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(true);
    } catch (err) {
      console.error('[Contact] submit error:', err);
      showToast('Could not send your message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Contact Us' }]} />
          <h1>Get in Touch With {settings.companyName}</h1>
          <p>
            Have a question about your vehicle, pricing packages, or corporate fleet maintenance? Our service advisors are ready to help.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {/* 4 Info Cards */}
          <div className="benefits-grid" style={{ marginBottom: 36 }}>
            <div className="card">
              <div className="benefit-item__icon" style={{ marginBottom: 12 }}>
                <MapPin size={22} />
              </div>
              <h4 style={{ marginBottom: 6 }}>Workshop Address</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{settings.address}</p>
            </div>

            <div className="card">
              <div className="benefit-item__icon" style={{ marginBottom: 12 }}>
                <Phone size={22} />
              </div>
              <h4 style={{ marginBottom: 6 }}>Call Service Desk</h4>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--orange-primary)' }}
              >
                {settings.phone}
              </a>
            </div>

            <div className="card">
              <div className="benefit-item__icon" style={{ marginBottom: 12 }}>
                <Mail size={22} />
              </div>
              <h4 style={{ marginBottom: 6 }}>Email Support</h4>
              <a
                href={`mailto:${settings.email}`}
                style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--navy-primary)' }}
              >
                {settings.email}
              </a>
            </div>

            <div className="card">
              <div className="benefit-item__icon" style={{ marginBottom: 12 }}>
                <Clock size={22} />
              </div>
              <h4 style={{ marginBottom: 6 }}>Business Hours</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{settings.businessHours}</p>
            </div>
          </div>

          {/* Contact Form & Interactive Map Visual */}
          <div className="booking-layout">
            <div className="card">
              <h2 style={{ fontSize: '1.45rem', marginBottom: 6 }}>Send Us a Message</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                Fill out the form below and our team will get back to you within 2 business hours.
              </p>

              {submitted && (
                <div
                  style={{
                    background: 'var(--success-bg)',
                    color: 'var(--success)',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 18,
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  <CheckCircle2 size={20} />
                  <span>Message saved! Our workshop advisor will reach out to you shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="c-name">Full Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      className="form-control"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-email">Email Address *</label>
                    <input
                      id="c-email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="c-phone">Phone Number *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      className="form-control"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-subject">Subject *</label>
                    <input
                      id="c-subject"
                      type="text"
                      className="form-control"
                      placeholder="Service inquiry / feedback"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    />
                    {errors.subject && <span className="form-error">{errors.subject}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="c-msg">Message *</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    className="form-control"
                    placeholder="Write your questions or vehicle symptoms..."
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <Button type="submit" size="lg" disabled={submitting}>
                  <Send size={17} /> {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>

            {/* Map Location Card + Social Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div
                  style={{
                    height: 270,
                    background:
                      'linear-gradient(135deg, #e2e8f0 25%, #f1f5f9 25%, #f1f5f9 50%, #e2e8f0 50%, #e2e8f0 75%, #f1f5f9 75%, #f1f5f9 100%)',
                    backgroundSize: '48px 48px',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* Clean vector road overlay */}
                  <svg
                    viewBox="0 0 400 260"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                    aria-hidden="true"
                  >
                    <path d="M0 90 Q180 60 400 130" stroke="#ffffff" strokeWidth="14" fill="none" />
                    <path d="M140 0 Q175 140 160 260" stroke="#ffffff" strokeWidth="12" fill="none" />
                    <path d="M270 0 L240 260" stroke="#cbd5e1" strokeWidth="7" fill="none" />
                  </svg>

                  <div
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      background: 'var(--white)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '16px 20px',
                      boxShadow: 'var(--shadow-lg)',
                      maxWidth: 270,
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'var(--orange-primary)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 8px',
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <strong style={{ display: 'block', color: 'var(--navy-primary)' }}>
                      {settings.companyName} Workshop
                    </strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', margin: '4px 0 12px' }}>
                      {settings.address}
                    </span>
                    <Button
                      size="sm"
                      href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation size={14} /> Open in Google Maps
                    </Button>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>Connect With Us</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                  Follow our channels for workshop behind-the-scenes, seasonal service promos, and DIY care tips.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {socials.facebook && (
                    <Button href={socials.facebook} target="_blank" rel="noopener noreferrer" variant="outline-navy" size="sm">
                      <Facebook size={15} /> Facebook
                    </Button>
                  )}
                  {socials.instagram && (
                    <Button href={socials.instagram} target="_blank" rel="noopener noreferrer" variant="outline-navy" size="sm">
                      <Instagram size={15} /> Instagram
                    </Button>
                  )}
                  {socials.youtube && (
                    <Button href={socials.youtube} target="_blank" rel="noopener noreferrer" variant="outline-navy" size="sm">
                      <Youtube size={15} /> YouTube
                    </Button>
                  )}
                  {socials.linkedin && (
                    <Button href={socials.linkedin} target="_blank" rel="noopener noreferrer" variant="outline-navy" size="sm">
                      <Linkedin size={15} /> LinkedIn
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">QUICK ANSWERS</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
          </div>
          <FAQAccordion items={FAQ_ITEMS.slice(0, 4)} defaultOpenIndex={0} />
        </div>
      </section>
    </>
  );
}
