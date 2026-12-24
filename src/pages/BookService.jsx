import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Car,
  Wrench,
  User,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CAR_BRANDS,
  FUEL_TYPES,
  TIME_SLOTS,
  PICKUP_OPTIONS,
  formatCurrency,
  getTodayISO,
} from '../utils/helpers';
import { validateBookingStep } from '../utils/validation';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';

const STEPS = [
  { num: 1, title: 'Car Details', icon: Car },
  { num: 2, title: 'Select Service', icon: Wrench },
  { num: 3, title: 'Customer Info', icon: User },
  { num: 4, title: 'Appointment', icon: Calendar },
  { num: 5, title: 'Review & Confirm', icon: CheckCircle2 },
];

export default function BookService() {
  const { services, packages, settings, createBooking, showToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const prefill = location.state || {};

  useDocumentTitle(
    `Book a Car Service | ${settings.companyName}`,
    'Schedule your car servicing appointment online in 5 simple steps with free doorstep pickup & delivery.'
  );

  const initialServiceObj = services.find((s) => s.slug === prefill.prefillServiceSlug);

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    carBrand: prefill.prefillBrand || '',
    carModel: '',
    registrationNumber: '',
    fuelType: 'Petrol',
    manufacturingYear: String(new Date().getFullYear() - 2),
    serviceCategory: initialServiceObj?.category || (prefill.prefillPackageId ? 'Service Package' : 'Periodic Maintenance'),
    packageId: prefill.prefillPackageId || (!initialServiceObj ? 'standard' : ''),
    additionalServices: initialServiceObj ? [initialServiceObj.title] : [],
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Kolkata',
    pinCode: '',
    preferredDate: prefill.prefillDate || getTodayISO(),
    timeSlot: TIME_SLOTS[0],
    pickupDrop: PICKUP_OPTIONS[0],
    notes: '',
  });

  useEffect(() => {
    if (prefill.prefillBrand || prefill.prefillServiceSlug || prefill.prefillPackageId || prefill.prefillDate) {
      setFormData((prev) => ({
        ...prev,
        carBrand: prefill.prefillBrand || prev.carBrand,
        preferredDate: prefill.prefillDate || prev.preferredDate,
        packageId: prefill.prefillPackageId ?? prev.packageId,
        additionalServices:
          prefill.prefillServiceTitle && !prev.additionalServices.includes(prefill.prefillServiceTitle)
            ? [prefill.prefillServiceTitle]
            : prev.additionalServices,
      }));
    }
  }, [prefill.prefillBrand, prefill.prefillServiceSlug, prefill.prefillServiceTitle, prefill.prefillPackageId, prefill.prefillDate]);

  const selectedPackage = useMemo(
    () => packages.find((p) => p.id === formData.packageId) || null,
    [packages, formData.packageId]
  );

  const selectedAddonObjects = useMemo(
    () => services.filter((s) => formData.additionalServices.includes(s.title)),
    [services, formData.additionalServices]
  );

  const estimatedAmount = useMemo(() => {
    const pkgCost = selectedPackage ? Number(selectedPackage.price) : 0;
    const addonCost = selectedAddonObjects.reduce((sum, s) => sum + Number(s.price), 0);
    return pkgCost + addonCost;
  }, [selectedPackage, selectedAddonObjects]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ['Service Package', ...cats];
  }, [services]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleAddonService = (title) => {
    setFormData((prev) => {
      const exists = prev.additionalServices.includes(title);
      const next = exists
        ? prev.additionalServices.filter((t) => t !== title)
        : [...prev.additionalServices, title];
      return { ...prev, additionalServices: next };
    });
    if (errors.serviceSelection) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.serviceSelection;
        return next;
      });
    }
  };

  const handleNext = () => {
    const stepErrors = validateBookingStep(step, formData);
    if (step === 2 && !formData.packageId && formData.additionalServices.length === 0) {
      stepErrors.serviceSelection = 'Please choose at least one Service Package or Additional Service.';
    }
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      showToast('Please fix the highlighted fields before continuing.', 'error');
      return;
    }
    setErrors({});
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleConfirmBooking = async () => {
    if (isSubmitting) return;

    // Validate all steps again before final save
    for (let s = 1; s <= 4; s += 1) {
      const stepErrs = validateBookingStep(s, formData);
      if (Object.keys(stepErrs).length > 0) {
        setStep(s);
        setErrors(stepErrs);
        showToast(`Please complete Step ${s} details cleanly.`, 'error');
        return;
      }
    }
    if (!formData.packageId && formData.additionalServices.length === 0) {
      setStep(2);
      setErrors({ serviceSelection: 'Select at least one package or service.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createBooking({
        ...formData,
        packageName: selectedPackage?.name || '',
        estimatedAmount,
      });
      const { emailNotification, ...bookingRecord } = created;
      if (emailNotification?.sent) {
        showToast(
          `Booking ${bookingRecord.id} confirmed! Confirmation email sent to ${bookingRecord.email}.`,
          'success'
        );
      } else {
        showToast(`Booking ${bookingRecord.id} confirmed!`, 'success');
      }
      navigate(`/booking-confirmation/${bookingRecord.id}`, {
        state: { booking: bookingRecord, emailNotification },
      });
    } catch (err) {
      console.error('[Booking] Create failed:', err);
      showToast('Could not save booking to Firebase. Please check your connection and try again.', 'error');
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Book a Service' }]} />
          <h1>Book Your Car Service</h1>
          <p>
            Complete the 5-step appointment wizard below. Zero advance payment required—pay upon delivery.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {/* Step Indicators */}
          <div className="wizard-steps" aria-label="Booking progress">
            {STEPS.map((item) => {
              const Icon = item.icon;
              const isDone = step > item.num;
              const isActive = step === item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.num < step) setStep(item.num);
                  }}
                  className={`wizard-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  style={{ cursor: item.num < step ? 'pointer' : 'default', textAlign: 'left' }}
                >
                  <span className="wizard-step__circle">
                    {isDone ? <Check size={15} /> : item.num}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon size={15} />
                    <span>{item.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="booking-layout">
            {/* Main Form Card */}
            <div className="card">
              {step === 1 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Step 1: Select Car Details</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                    Tell us about your vehicle so we prepare matching OEM filters, oil grades, and diagnostic profiles.
                  </p>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="carBrand">Car Brand *</label>
                      <select
                        id="carBrand"
                        className="form-control"
                        value={formData.carBrand}
                        onChange={(e) => updateField('carBrand', e.target.value)}
                      >
                        <option value="">Select Brand</option>
                        {CAR_BRANDS.map((brand) => (
                          <option key={brand} value={brand}>
                            {brand}
                          </option>
                        ))}
                      </select>
                      {errors.carBrand && <span className="form-error">{errors.carBrand}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="carModel">Car Model *</label>
                      <input
                        id="carModel"
                        type="text"
                        className="form-control"
                        placeholder="e.g., City ZX, Creta SX, Swift"
                        value={formData.carModel}
                        onChange={(e) => updateField('carModel', e.target.value)}
                      />
                      {errors.carModel && <span className="form-error">{errors.carModel}</span>}
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="registrationNumber">Registration Number *</label>
                      <input
                        id="registrationNumber"
                        type="text"
                        className="form-control"
                        placeholder="e.g., WB 06 AB 1234"
                        value={formData.registrationNumber}
                        onChange={(e) => updateField('registrationNumber', e.target.value.toUpperCase())}
                      />
                      {errors.registrationNumber && (
                        <span className="form-error">{errors.registrationNumber}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="fuelType">Fuel Type *</label>
                      <select
                        id="fuelType"
                        className="form-control"
                        value={formData.fuelType}
                        onChange={(e) => updateField('fuelType', e.target.value)}
                      >
                        {FUEL_TYPES.map((ft) => (
                          <option key={ft} value={ft}>
                            {ft}
                          </option>
                        ))}
                      </select>
                      {errors.fuelType && <span className="form-error">{errors.fuelType}</span>}
                    </div>
                  </div>

                  <div className="form-group" style={{ maxWidth: 260 }}>
                    <label htmlFor="manufacturingYear">Manufacturing Year *</label>
                    <input
                      id="manufacturingYear"
                      type="number"
                      min="1995"
                      max={new Date().getFullYear() + 1}
                      className="form-control"
                      value={formData.manufacturingYear}
                      onChange={(e) => updateField('manufacturingYear', e.target.value)}
                    />
                    {errors.manufacturingYear && (
                      <span className="form-error">{errors.manufacturingYear}</span>
                    )}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Step 2: Select Service &amp; Package</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                    Choose a curated service package, add individual repairs, or mix and match.
                  </p>

                  <div className="form-group">
                    <label htmlFor="serviceCategory">Primary Service Category</label>
                    <select
                      id="serviceCategory"
                      className="form-control"
                      value={formData.serviceCategory}
                      onChange={(e) => updateField('serviceCategory', e.target.value)}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Service Package (Optional)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
                      <button
                        type="button"
                        onClick={() => updateField('packageId', '')}
                        className={`addon-check ${formData.packageId === '' ? 'selected' : ''}`}
                        style={{ flexDirection: 'column', alignItems: 'flex-start', background: 'var(--white)' }}
                      >
                        <strong style={{ fontSize: '0.9rem', color: 'var(--navy-primary)' }}>Individual Only</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>No bundled package</span>
                      </button>

                      {packages.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => updateField('packageId', pkg.id)}
                          className={`addon-check ${formData.packageId === pkg.id ? 'selected' : ''}`}
                          style={{ flexDirection: 'column', alignItems: 'flex-start', background: 'var(--white)', textAlign: 'left' }}
                        >
                          <strong style={{ fontSize: '0.9rem', color: 'var(--navy-primary)' }}>{pkg.name}</strong>
                          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--orange-primary)' }}>
                            {formatCurrency(pkg.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Additional Services</label>
                    <div className="addon-grid">
                      {services.map((srv) => {
                        const checked = formData.additionalServices.includes(srv.title);
                        return (
                          <label
                            key={srv.id}
                            className={`addon-check ${checked ? 'selected' : ''}`}
                          >
                            <span className="addon-check__left">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddonService(srv.title)}
                              />
                              <span>{srv.title}</span>
                            </span>
                            <strong style={{ fontSize: '0.84rem', color: 'var(--orange-primary)' }}>
                              {formatCurrency(srv.price)}
                            </strong>
                          </label>
                        );
                      })}
                    </div>
                    {errors.serviceSelection && (
                      <span className="form-error">{errors.serviceSelection}</span>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Step 3: Customer Details</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                    Enter your contact and pickup address details for booking confirmation and live status alerts.
                  </p>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        className="form-control"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                      />
                      {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="phone">Mobile Number *</label>
                      <input
                        id="phone"
                        type="tel"
                        className="form-control"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="pinCode">PIN Code *</label>
                      <input
                        id="pinCode"
                        type="text"
                        maxLength={6}
                        className="form-control"
                        placeholder="e.g., 700091"
                        value={formData.pinCode}
                        onChange={(e) => updateField('pinCode', e.target.value)}
                      />
                      {errors.pinCode && <span className="form-error">{errors.pinCode}</span>}
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="address">Address *</label>
                      <input
                        id="address"
                        type="text"
                        className="form-control"
                        placeholder="Flat / Street / Landmark"
                        value={formData.address}
                        onChange={(e) => updateField('address', e.target.value)}
                      />
                      {errors.address && <span className="form-error">{errors.address}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="city">City *</label>
                      <input
                        id="city"
                        type="text"
                        className="form-control"
                        placeholder="Kolkata"
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                      />
                      {errors.city && <span className="form-error">{errors.city}</span>}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Step 4: Schedule Appointment</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                    Choose your convenient date, bay time slot, and vehicle handover option.
                  </p>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="preferredDate">Preferred Date *</label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={getTodayISO()}
                        className="form-control"
                        value={formData.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                      />
                      {errors.preferredDate && (
                        <span className="form-error">{errors.preferredDate}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="timeSlot">Available Time Slot *</label>
                      <select
                        id="timeSlot"
                        className="form-control"
                        value={formData.timeSlot}
                        onChange={(e) => updateField('timeSlot', e.target.value)}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.timeSlot && <span className="form-error">{errors.timeSlot}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="pickupDrop">Pickup &amp; Drop-off Preference *</label>
                    <select
                      id="pickupDrop"
                      className="form-control"
                      value={formData.pickupDrop}
                      onChange={(e) => updateField('pickupDrop', e.target.value)}
                    >
                      {PICKUP_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.pickupDrop && <span className="form-error">{errors.pickupDrop}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes">Specific Issues or Mechanic Notes (Optional)</label>
                    <textarea
                      id="notes"
                      rows={3}
                      className="form-control"
                      placeholder="Describe any unusual noises, warning lights, or special requests..."
                      value={formData.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Step 5: Review &amp; Confirm Booking</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 22 }}>
                    Please review all vehicle, service, and appointment details before confirming.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                      <h4 style={{ marginBottom: 8 }}>Vehicle Details</h4>
                      <p style={{ fontSize: '0.9rem' }}>
                        <strong>{formData.carBrand} {formData.carModel}</strong> ({formData.manufacturingYear}, {formData.fuelType}) &bull; Reg: <strong>{formData.registrationNumber}</strong>
                      </p>
                    </div>

                    <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                      <h4 style={{ marginBottom: 8 }}>Customer &amp; Pickup Details</h4>
                      <p style={{ fontSize: '0.9rem' }}>
                        <strong>{formData.fullName}</strong> &bull; {formData.phone} &bull; {formData.email}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                        {formData.address}, {formData.city} – {formData.pinCode}
                      </p>
                    </div>

                    <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-light)' }}>
                      <h4 style={{ marginBottom: 8 }}>Appointment Slot</h4>
                      <p style={{ fontSize: '0.9rem' }}>
                        <strong>{formData.preferredDate}</strong> &bull; {formData.timeSlot}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                        {formData.pickupDrop}
                      </p>
                    </div>

                    <div style={{ padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <h4 style={{ marginBottom: 10 }}>Price Breakdown</h4>
                      {selectedPackage && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.9rem' }}>
                          <span>Package: {selectedPackage.name}</span>
                          <strong>{formatCurrency(selectedPackage.price)}</strong>
                        </div>
                      )}
                      {selectedAddonObjects.map((srv) => (
                        <div
                          key={srv.id}
                          style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.9rem' }}
                        >
                          <span>{srv.title}</span>
                          <strong>{formatCurrency(srv.price)}</strong>
                        </div>
                      ))}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          paddingTop: 10,
                          marginTop: 10,
                          borderTop: '1px solid var(--border-color)',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: 'var(--navy-primary)',
                        }}
                      >
                        <span>Total Estimated Payable</span>
                        <span style={{ color: 'var(--orange-primary)' }}>
                          {formatCurrency(estimatedAmount)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                {step > 1 ? (
                  <Button variant="outline-navy" onClick={handleBack}>
                    <ArrowLeft size={16} /> Back
                  </Button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <Button onClick={handleNext}>
                    Continue <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Button
                    onClick={handleConfirmBooking}
                    disabled={isSubmitting}
                    size="lg"
                  >
                    <CheckCircle2 size={18} />
                    <span>{isSubmitting ? 'Confirming...' : 'Confirm Booking'}</span>
                  </Button>
                )}
              </div>
            </div>

            {/* Live Summary Sidebar */}
            <aside className="card" style={{ position: 'sticky', top: 96 }}>
              <span className="eyebrow">BOOKING SUMMARY</span>
              <h3 style={{ marginBottom: 14 }}>Your Estimate</h3>

              <div style={{ fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Vehicle</span>
                  <strong>
                    {formData.carBrand ? `${formData.carBrand} ${formData.carModel}` : 'Not selected'}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Package</span>
                  <strong>{selectedPackage ? selectedPackage.name : 'None'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Add-on Services</span>
                  <strong>{selectedAddonObjects.length} selected</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Date</span>
                  <strong>{formData.preferredDate || 'TBD'}</strong>
                </div>
              </div>

              <div
                style={{
                  background: 'var(--bg-light)',
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 16,
                }}
              >
                <span style={{ fontWeight: 600 }}>Estimated Total</span>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: 'var(--orange-primary)',
                  }}
                >
                  {formatCurrency(estimatedAmount)}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <span>Free cancellation anytime before workshop check-in. Pay only after inspection.</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
