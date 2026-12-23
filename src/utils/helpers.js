export const BOOKING_STATUSES = [
  'Booking Confirmed',
  'Vehicle Received',
  'Inspection in Progress',
  'Service in Progress',
  'Quality Check',
  'Ready for Delivery',
  'Completed',
  'Cancelled',
];

export const ACTIVE_PROGRESS_STEPS = [
  'Booking Confirmed',
  'Vehicle Received',
  'Inspection in Progress',
  'Service in Progress',
  'Quality Check',
  'Ready for Delivery',
  'Completed',
];

export const CAR_BRANDS = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata Motors',
  'Mahindra',
  'Honda',
  'Toyota',
  'Kia',
  'Volkswagen',
  'Skoda',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'MG Motor',
  'Renault',
  'Nissan',
  'Ford',
];

export const FUEL_TYPES = ['Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric'];

export const TIME_SLOTS = [
  '09:00 AM - 10:30 AM',
  '10:30 AM - 12:00 PM',
  '12:00 PM - 01:30 PM',
  '02:30 PM - 04:00 PM',
  '04:00 PM - 05:30 PM',
  '05:30 PM - 07:00 PM',
];

export const PICKUP_OPTIONS = [
  'Free Doorstep Pickup & Drop-off',
  'Self Drop-off at AutoCare Workshop',
  'Pickup Only (Self Collect Later)',
];

export function formatCurrency(value) {
  const num = Number(value) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function generateUniqueId(prefix = 'ID', existingIds = []) {
  const existing = new Set(existingIds);
  let candidate = '';
  let guard = 0;
  do {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const stamp = Date.now().toString().slice(-4);
    candidate = `${prefix}-${stamp}${rand}`.slice(0, prefix.length + 7);
    guard += 1;
  } while (existing.has(candidate) && guard < 20);
  return candidate;
}

export function generateBookingId(existingBookings = []) {
  const existing = new Set(existingBookings.map((b) => b.id));
  const year = new Date().getFullYear();
  let seq = existingBookings.length + 101;
  let candidate = `AC-${year}-${seq}`;
  while (existing.has(candidate)) {
    seq += 1;
    candidate = `AC-${year}-${seq}`;
  }
  return candidate;
}

export function getStatusVariant(status) {
  switch (status) {
    case 'Completed':
      return 'success';
    case 'Ready for Delivery':
      return 'teal';
    case 'Quality Check':
    case 'Service in Progress':
    case 'Inspection in Progress':
      return 'info';
    case 'Vehicle Received':
      return 'purple';
    case 'Cancelled':
      return 'danger';
    case 'Booking Confirmed':
    default:
      return 'warning';
  }
}

export function downloadFile(content, filename, mimeType = 'application/json') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
