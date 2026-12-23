export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function normalizePhone(phone) {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    return digits.slice(-10);
  }
  return digits;
}

export function isValidPhone(phone) {
  const digits = normalizePhone(phone);
  return /^[6-9]\d{9}$/.test(digits) || /^\d{10}$/.test(digits);
}

export function isValidRegistration(reg) {
  if (!reg || typeof reg !== 'string') return false;
  const cleaned = reg.replace(/[\s-]/g, '').toUpperCase();
  return /^[A-Z0-9]{6,12}$/.test(cleaned);
}

export function isValidPinCode(pin) {
  if (!pin) return false;
  return /^\d{6}$/.test(String(pin).trim());
}

export function validateBookingStep(step, formData) {
  const errors = {};

  if (step === 1) {
    if (!formData.carBrand?.trim()) errors.carBrand = 'Please select your car brand.';
    if (!formData.carModel?.trim()) errors.carModel = 'Please enter your car model.';
    if (!isValidRegistration(formData.registrationNumber)) {
      errors.registrationNumber = 'Enter a valid registration number (e.g., WB 06 AB 1234).';
    }
    if (!formData.fuelType?.trim()) errors.fuelType = 'Please select fuel type.';
    const year = Number(formData.manufacturingYear);
    const maxYear = new Date().getFullYear() + 1;
    if (!year || year < 1995 || year > maxYear) {
      errors.manufacturingYear = `Enter a valid year between 1995 and ${maxYear}.`;
    }
  }

  if (step === 2) {
    if (!formData.serviceCategory?.trim() && !formData.packageId) {
      errors.serviceCategory = 'Please select a service or service package.';
    }
  }

  if (step === 3) {
    if (!formData.fullName?.trim() || formData.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(formData.phone)) {
      errors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!formData.address?.trim() || formData.address.trim().length < 5) {
      errors.address = 'Please enter your street address.';
    }
    if (!formData.city?.trim()) {
      errors.city = 'Please enter your city.';
    }
    if (!isValidPinCode(formData.pinCode)) {
      errors.pinCode = 'Please enter a valid 6-digit PIN code.';
    }
  }

  if (step === 4) {
    if (!formData.preferredDate) {
      errors.preferredDate = 'Please select a preferred appointment date.';
    } else {
      const selected = new Date(`${formData.preferredDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        errors.preferredDate = 'Appointment date cannot be in the past.';
      }
    }
    if (!formData.timeSlot?.trim()) {
      errors.timeSlot = 'Please choose an available time slot.';
    }
    if (!formData.pickupDrop?.trim()) {
      errors.pickupDrop = 'Please select pickup/drop-off preference.';
    }
  }

  return errors;
}

export function validateContactForm(data) {
  const errors = {};
  if (!data.name?.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!data.subject?.trim()) {
    errors.subject = 'Please enter a subject.';
  }
  if (!data.message?.trim() || data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }
  return errors;
}
