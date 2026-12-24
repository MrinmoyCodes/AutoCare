import { auth } from '../firebase/config';

const EMAIL_API_ENDPOINT = '/api/send-booking-email';

async function getAuthHeaders() {
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  if (auth?.currentUser) {
    try {
      const token = await auth.currentUser.getIdToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn('[emailService] Could not fetch Firebase ID token:', err?.message);
    }
  }

  return headers;
}

export async function checkEmailNotificationStatus() {
  try {
    const res = await fetch(EMAIL_API_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, configured: false, provider: 'brevo' };
    }
    return await res.json();
  } catch {
    return { ok: false, configured: false, provider: 'brevo' };
  }
}

export async function sendBookingEmailNotification({
  event,
  bookingId,
  expectedStatus,
  phone,
  toEmail,
}) {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(EMAIL_API_ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        event,
        bookingId,
        expectedStatus,
        phone,
        toEmail,
      }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        sent: false,
        skipped: true,
        reason: 'Email API route is unavailable in this environment.',
      };
    }

    const data = await res.json();
    if (!res.ok) {
      return {
        ok: false,
        sent: false,
        error: data?.error || `Email service returned HTTP ${res.status}`,
      };
    }
    return data;
  } catch (err) {
    console.warn('[emailService] Email dispatch note:', err?.message);
    return {
      ok: false,
      sent: false,
      error: err?.message || 'Network error while sending email notification.',
    };
  }
}
