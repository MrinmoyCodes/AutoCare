const RECENT_EVENT_WINDOW_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 500;
const sentEmailCache = new Map();

const STATUS_DETAILS = {
  'Booking Confirmed': {
    headline: 'Your Service Appointment is Confirmed!',
    badgeBg: '#ECFDF3',
    badgeText: '#027A48',
    summary:
      'Thank you for choosing AutoCare. Our workshop team has reserved your slot and will be ready for your vehicle.',
  },
  'Vehicle Received': {
    headline: 'Vehicle Checked In at AutoCare Workshop',
    badgeBg: '#EFF8FF',
    badgeText: '#175CD3',
    summary:
      'Your vehicle has arrived safely at our service bay and has been assigned to a certified service advisor.',
  },
  'Inspection in Progress': {
    headline: 'Multi-Point Inspection Underway',
    badgeBg: '#EFF8FF',
    badgeText: '#175CD3',
    summary:
      'Our technicians are performing a thorough multi-point inspection and diagnostic check on your vehicle.',
  },
  'Service in Progress': {
    headline: 'Your Car Service is Currently in Progress',
    badgeBg: '#FFF4ED',
    badgeText: '#C4320A',
    summary:
      'Certified technicians are actively servicing your car using genuine manufacturer-spec parts and lubricants.',
  },
  'Quality Check': {
    headline: 'Final Quality Inspection Underway',
    badgeBg: '#F4F3FF',
    badgeText: '#5925DC',
    summary:
      'Service work is complete and your car is going through our multi-point road & safety quality verification.',
  },
  'Ready for Delivery': {
    headline: 'Great News! Your Car is Ready for Delivery',
    badgeBg: '#ECFDF3',
    badgeText: '#027A48',
    summary:
      'Your vehicle passed final quality checks and is ready for workshop pickup or doorstep delivery as scheduled.',
  },
  Completed: {
    headline: 'Service Completed — Thank You for Driving with AutoCare',
    badgeBg: '#ECFDF3',
    badgeText: '#027A48',
    summary:
      'Your car service has been marked completed. We appreciate your trust in AutoCare and wish you safe journeys!',
  },
  Cancelled: {
    headline: 'Service Booking Cancelled',
    badgeBg: '#FEF3F2',
    badgeText: '#B42318',
    summary:
      'This service appointment has been cancelled. If this was unintentional or you want to reschedule, book a new slot anytime.',
  },
};

function rememberSentKey(key) {
  if (sentEmailCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = sentEmailCache.keys().next().value;
    if (oldestKey) sentEmailCache.delete(oldestKey);
  }
  sentEmailCache.set(key, Date.now());
}

function normalizeLast10(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  return digits.length > 10 ? digits.slice(-10) : digits;
}

function maskEmail(email) {
  if (!email || !email.includes('@')) return '';
  const [local, domain] = email.split('@');
  if (local.length <= 2) return `${local[0] || '*'}***@${domain}`;
  return `${local.slice(0, 2)}***@${domain}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCurrencyINR(value) {
  const num = Number(value) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
}

function formatReadableDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function isValidEmailAddress(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map((item) => fromFirestoreValue(item));
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function parseFirestoreDocument(docJson) {
  if (!docJson || !docJson.fields) return null;
  const parsed = {};
  for (const [key, value] of Object.entries(docJson.fields)) {
    parsed[key] = fromFirestoreValue(value);
  }
  if (docJson.name && !parsed.id) {
    parsed.id = docJson.name.split('/').pop();
  }
  return parsed;
}

async function fetchFirestoreDocument(projectId, collectionName, docId, idToken = '') {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/${encodeURIComponent(collectionName)}/${encodeURIComponent(docId)}`;

  const headers = { Accept: 'application/json' };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(url, { method: 'GET', headers });
  if (res.status === 404) return null;
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore read (${collectionName}/${docId}) failed (${res.status}): ${errText}`);
  }
  const data = await res.json();
  return parseFirestoreDocument(data);
}

async function verifyAdminIdToken(idToken, firebaseApiKey, firebaseProjectId) {
  if (!idToken || !firebaseApiKey) {
    return { isAdmin: false, user: null };
  }

  const lookupRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );

  if (!lookupRes.ok) {
    return { isAdmin: false, user: null };
  }

  const lookupData = await lookupRes.json();
  const user = lookupData?.users?.[0];
  if (!user || !user.localId) {
    return { isAdmin: false, user: null };
  }

  if (String(user.email || '').toLowerCase() === 'admin@autocare.com') {
    return { isAdmin: true, user };
  }

  // Fallback check against /admins/{uid} collection using user's own verified ID token
  try {
    const adminDoc = await fetchFirestoreDocument(firebaseProjectId, 'admins', user.localId, idToken);
    if (adminDoc) {
      return { isAdmin: true, user };
    }
  } catch {
    // Ignore permission errors; treat as non-admin
  }

  return { isAdmin: false, user };
}

function resolveSafeSiteOrigin(headers = {}, env = {}) {
  const configured = String(env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured;
  }

  const host = String(headers['x-forwarded-host'] || headers.host || '').trim();
  const proto = String(headers['x-forwarded-proto'] || (host.includes('localhost') ? 'http' : 'https'))
    .split(',')[0]
    .trim();

  if (
    host &&
    (host.endsWith('.vercel.app') ||
      host.startsWith('localhost:') ||
      host.startsWith('127.0.0.1:'))
  ) {
    return `${proto}://${host}`;
  }

  return 'https://autocare-webapp.vercel.app';
}

function buildBookingEmailContent({ booking, settings, event, siteOrigin }) {
  const companyName = settings?.companyName || 'AutoCare';
  const tagline = settings?.tagline || 'Car Service & Repair';
  const supportPhone = settings?.phone || '+91 98765 43210';
  const supportEmail = settings?.email || 'support@autocare.com';
  const workshopAddress = settings?.address || '123 Auto Street, Salt Lake, Kolkata – 700091';
  const businessHours = settings?.businessHours || 'Mon - Sat: 9:00 AM - 7:00 PM';

  const status = booking.status || 'Booking Confirmed';
  const meta = STATUS_DETAILS[status] || STATUS_DETAILS['Booking Confirmed'];
  const isInitialConfirmation = event === 'created' || status === 'Booking Confirmed';

  const servicesList = [
    booking.packageName ? booking.packageName : '',
    ...(Array.isArray(booking.additionalServices) ? booking.additionalServices : []),
  ]
    .filter(Boolean)
    .join(', ');

  const trackUrl = `${siteOrigin}/track-booking`;
  const subject = isInitialConfirmation
    ? `[${companyName}] Booking Confirmed (${booking.id}) – ${booking.carBrand} ${booking.carModel}`
    : `[${companyName}] Service Update: ${status} (${booking.id})`;

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F7FA;font-family:Arial,Helvetica,sans-serif;color:#101B32;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F5F7FA;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E5E7EB;">
          <tr>
            <td style="background-color:#071B3A;padding:24px 28px;border-bottom:4px solid #FF6900;">
              <div style="font-size:22px;font-weight:800;letter-spacing:0.2px;color:#FFFFFF;">
                <span style="color:#FFFFFF;">${escapeHtml(companyName)}</span>
              </div>
              <div style="font-size:12px;color:#CBD5E1;letter-spacing:1px;text-transform:uppercase;margin-top:4px;">
                ${escapeHtml(tagline)}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:28px;">
              <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:${meta.badgeBg};color:${meta.badgeText};font-size:12px;font-weight:700;margin-bottom:14px;">
                Status: ${escapeHtml(status)}
              </span>

              <h1 style="margin:0 0 10px 0;font-size:21px;line-height:1.35;color:#071B3A;">
                ${escapeHtml(meta.headline)}
              </h1>

              <p style="margin:0 0 22px 0;font-size:14px;line-height:1.6;color:#475467;">
                Hi <strong>${escapeHtml(booking.customerName)}</strong>, ${escapeHtml(meta.summary)}
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E5E7EB;border-radius:10px;margin-bottom:22px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="font-size:13.5px;color:#101B32;">
                      <tr>
                        <td width="40%" style="color:#667085;">Booking ID</td>
                        <td style="font-weight:700;color:#071B3A;">${escapeHtml(booking.id)}</td>
                      </tr>
                      <tr>
                        <td style="color:#667085;">Vehicle</td>
                        <td style="font-weight:600;">${escapeHtml(booking.carBrand)} ${escapeHtml(booking.carModel)} (${escapeHtml(booking.registrationNumber)})</td>
                      </tr>
                      <tr>
                        <td style="color:#667085;">Appointment</td>
                        <td style="font-weight:600;">${escapeHtml(formatReadableDate(booking.preferredDate))} &bull; ${escapeHtml(booking.timeSlot)}</td>
                      </tr>
                      <tr>
                        <td style="color:#667085;">Pickup / Drop-off</td>
                        <td>${escapeHtml(booking.pickupDrop)}</td>
                      </tr>
                      <tr>
                        <td style="color:#667085;">Selected Service</td>
                        <td>${escapeHtml(servicesList || booking.serviceCategory || 'Standard Car Service')}</td>
                      </tr>
                      <tr>
                        <td style="color:#667085;">Estimated Total</td>
                        <td style="font-weight:800;font-size:16px;color:#FF6900;">${escapeHtml(formatCurrencyINR(booking.estimatedAmount))}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <div style="text-align:center;margin:24px 0 18px;">
                <a href="${escapeHtml(trackUrl)}" style="display:inline-block;background-color:#FF6900;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:13px 28px;border-radius:8px;">
                  Track Service Status
                </a>
              </div>

              <p style="margin:0;font-size:12.5px;line-height:1.6;color:#667085;text-align:center;">
                Use Booking ID <strong>${escapeHtml(booking.id)}</strong> and your mobile number <strong>${escapeHtml(booking.phone)}</strong> anytime to view live workshop updates.
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color:#F8FAFC;border-top:1px solid #E5E7EB;padding:18px 28px;font-size:12px;line-height:1.6;color:#667085;">
              <strong style="color:#071B3A;">${escapeHtml(companyName)} Workshop</strong><br />
              ${escapeHtml(workshopAddress)}<br />
              Phone: ${escapeHtml(supportPhone)} &bull; Email: ${escapeHtml(supportEmail)}<br />
              Hours: ${escapeHtml(businessHours)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = [
    `${companyName} — ${tagline}`,
    `Status: ${status}`,
    '',
    meta.headline,
    `Hi ${booking.customerName}, ${meta.summary}`,
    '',
    `Booking ID: ${booking.id}`,
    `Vehicle: ${booking.carBrand} ${booking.carModel} (${booking.registrationNumber})`,
    `Appointment: ${formatReadableDate(booking.preferredDate)} | ${booking.timeSlot}`,
    `Pickup / Drop-off: ${booking.pickupDrop}`,
    `Service: ${servicesList || booking.serviceCategory || 'Standard Car Service'}`,
    `Estimated Total: ${formatCurrencyINR(booking.estimatedAmount)}`,
    '',
    `Track your booking live: ${trackUrl}`,
    `Workshop: ${workshopAddress} | Phone: ${supportPhone}`,
  ].join('\n');

  return { subject, htmlContent, textContent };
}

function buildTestEmailContent({ settings, siteOrigin }) {
  const companyName = settings?.companyName || 'AutoCare';
  const subject = `[${companyName}] Email Notifications Connected Successfully`;

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background-color:#F5F7FA;font-family:Arial,Helvetica,sans-serif;color:#101B32;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E5E7EB;">
    <div style="background:#071B3A;color:#FFFFFF;padding:20px 24px;border-bottom:4px solid #FF6900;">
      <strong style="font-size:19px;">${escapeHtml(companyName)}</strong>
      <div style="font-size:12px;color:#CBD5E1;margin-top:4px;">Transactional Email Verification</div>
    </div>
    <div style="padding:24px;font-size:14px;line-height:1.6;">
      <h2 style="margin:0 0 10px;color:#071B3A;font-size:18px;">Your Free Brevo Email Integration is Active!</h2>
      <p style="margin:0 0 14px;color:#475467;">
        Customers will now receive automated booking confirmation emails when scheduling a service and status update emails whenever you update a booking in Manage Bookings.
      </p>
      <a href="${escapeHtml(siteOrigin)}/admin/bookings" style="display:inline-block;background:#FF6900;color:#FFFFFF;text-decoration:none;font-weight:700;padding:11px 22px;border-radius:8px;">
        Open Manage Bookings
      </a>
    </div>
  </div>
</body>
</html>`;

  const textContent = `${companyName}: Your free Brevo transactional email integration is active! Booking confirmations and status updates will now send automatically.`;
  return { subject, htmlContent, textContent };
}

async function sendViaBrevo({
  apiKey,
  senderEmail,
  senderName,
  toEmail,
  toName,
  replyToEmail,
  subject,
  htmlContent,
  textContent,
}) {
  const payload = {
    sender: {
      name: senderName || 'AutoCare Car Service & Repair',
      email: senderEmail,
    },
    to: [
      {
        email: toEmail,
        name: toName || toEmail,
      },
    ],
    subject,
    htmlContent,
    textContent,
  };

  if (isValidEmailAddress(replyToEmail)) {
    payload.replyTo = { email: replyToEmail, name: senderName || 'AutoCare Support' };
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.message || data?.code || `Brevo API returned HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  return data;
}

export async function processBookingEmailRequest({ method = 'GET', headers = {}, body = {}, env = {} }) {
  const brevoApiKey = String(env.BREVO_API_KEY || '').trim();
  const senderEmail = String(env.BREVO_SENDER_EMAIL || '').trim();
  const senderName = String(env.BREVO_SENDER_NAME || 'AutoCare Car Service & Repair').trim();
  const configured = Boolean(brevoApiKey && senderEmail);

  if (method === 'GET') {
    return {
      statusCode: 200,
      payload: {
        ok: true,
        configured,
        provider: 'brevo',
        senderEmailMasked: configured ? maskEmail(senderEmail) : '',
      },
    };
  }

  if (method !== 'POST') {
    return {
      statusCode: 405,
      payload: { ok: false, error: 'Method Not Allowed' },
    };
  }

  if (!configured) {
    return {
      statusCode: 200,
      payload: {
        ok: true,
        sent: false,
        skipped: true,
        reason:
          'Email notifications are not configured yet. Add BREVO_API_KEY and BREVO_SENDER_EMAIL in your environment.',
      },
    };
  }

  const firebaseProjectId = String(env.VITE_FIREBASE_PROJECT_ID || env.FIREBASE_PROJECT_ID || '').trim();
  const firebaseApiKey = String(env.VITE_FIREBASE_API_KEY || env.FIREBASE_API_KEY || '').trim();

  if (!firebaseProjectId || !firebaseApiKey) {
    return {
      statusCode: 500,
      payload: { ok: false, sent: false, error: 'Server Firebase configuration is missing.' },
    };
  }

  const event = String(body?.event || '').trim();
  if (!['created', 'status_updated', 'resend', 'test'].includes(event)) {
    return {
      statusCode: 400,
      payload: { ok: false, sent: false, error: 'Invalid email notification event.' },
    };
  }

  const authHeader = String(headers.authorization || headers.Authorization || '');
  const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const adminCheck = idToken
    ? await verifyAdminIdToken(idToken, firebaseApiKey, firebaseProjectId)
    : { isAdmin: false, user: null };

  const siteOrigin = resolveSafeSiteOrigin(headers, env);

  // Admin-only test email
  if (event === 'test') {
    if (!adminCheck.isAdmin) {
      return {
        statusCode: 403,
        payload: { ok: false, sent: false, error: 'Admin sign-in is required to send test emails.' },
      };
    }

    const requestedTo = String(body?.toEmail || adminCheck.user?.email || senderEmail).trim();
    if (!isValidEmailAddress(requestedTo)) {
      return {
        statusCode: 400,
        payload: { ok: false, sent: false, error: 'Please enter a valid recipient email address.' },
      };
    }

    const settings = await fetchFirestoreDocument(firebaseProjectId, 'settings', 'site', idToken).catch(
      () => null
    );
    const { subject, htmlContent, textContent } = buildTestEmailContent({ settings, siteOrigin });

    const brevoResult = await sendViaBrevo({
      apiKey: brevoApiKey,
      senderEmail,
      senderName: settings?.companyName ? `${settings.companyName} Support` : senderName,
      toEmail: requestedTo,
      toName: settings?.companyName || 'AutoCare Admin',
      replyToEmail: settings?.email || senderEmail,
      subject,
      htmlContent,
      textContent,
    });

    return {
      statusCode: 200,
      payload: {
        ok: true,
        sent: true,
        recipient: requestedTo,
        messageId: brevoResult?.messageId || '',
      },
    };
  }

  const bookingId = String(body?.bookingId || '').trim().toUpperCase();
  if (!bookingId || bookingId.length < 3) {
    return {
      statusCode: 400,
      payload: { ok: false, sent: false, error: 'Booking ID is required.' },
    };
  }

  const [booking, settings] = await Promise.all([
    fetchFirestoreDocument(firebaseProjectId, 'bookings', bookingId, idToken),
    fetchFirestoreDocument(firebaseProjectId, 'settings', 'site', idToken).catch(() => null),
  ]);

  if (!booking) {
    return {
      statusCode: 404,
      payload: { ok: false, sent: false, error: `Booking ${bookingId} not found.` },
    };
  }

  if (!isValidEmailAddress(booking.email)) {
    return {
      statusCode: 400,
      payload: { ok: false, sent: false, error: 'Booking record does not have a valid email address.' },
    };
  }

  const requestPhoneLast10 = normalizeLast10(body?.phone);
  const bookingPhoneLast10 = normalizeLast10(booking.phone);

  if (event === 'created') {
    if (booking.status !== 'Booking Confirmed') {
      return {
        statusCode: 400,
        payload: { ok: false, sent: false, error: 'Booking is not in initial confirmed state.' },
      };
    }

    if (!adminCheck.isAdmin) {
      const createdMs = Date.parse(booking.createdAt || '');
      if (!createdMs || Math.abs(Date.now() - createdMs) > RECENT_EVENT_WINDOW_MS) {
        return {
          statusCode: 403,
          payload: { ok: false, sent: false, error: 'Confirmation window expired for this booking.' },
        };
      }
      if (!requestPhoneLast10 || requestPhoneLast10 !== bookingPhoneLast10) {
        return {
          statusCode: 403,
          payload: { ok: false, sent: false, error: 'Phone verification mismatch.' },
        };
      }
    }

    const dedupKey = `created:${bookingId}`;
    if (sentEmailCache.has(dedupKey)) {
      return {
        statusCode: 200,
        payload: {
          ok: true,
          sent: false,
          skipped: true,
          reason: 'Confirmation email already sent.',
        },
      };
    }

    const { subject, htmlContent, textContent } = buildBookingEmailContent({
      booking,
      settings,
      event: 'created',
      siteOrigin,
    });

    const brevoResult = await sendViaBrevo({
      apiKey: brevoApiKey,
      senderEmail,
      senderName: settings?.companyName ? `${settings.companyName} Service Desk` : senderName,
      toEmail: booking.email,
      toName: booking.customerName,
      replyToEmail: settings?.email || senderEmail,
      subject,
      htmlContent,
      textContent,
    });

    rememberSentKey(dedupKey);
    return {
      statusCode: 200,
      payload: {
        ok: true,
        sent: true,
        recipient: booking.email,
        messageId: brevoResult?.messageId || '',
      },
    };
  }

  if (event === 'status_updated') {
    const expectedStatus = String(body?.expectedStatus || '').trim();
    if (expectedStatus && booking.status !== expectedStatus) {
      return {
        statusCode: 409,
        payload: { ok: false, sent: false, error: 'Booking status mismatch in Firestore.' },
      };
    }

    const isCustomerCancel =
      booking.status === 'Cancelled' &&
      expectedStatus === 'Cancelled' &&
      requestPhoneLast10 &&
      requestPhoneLast10 === bookingPhoneLast10 &&
      Math.abs(Date.now() - Date.parse(booking.updatedAt || '')) <= RECENT_EVENT_WINDOW_MS;

    if (!adminCheck.isAdmin && !isCustomerCancel) {
      return {
        statusCode: 403,
        payload: { ok: false, sent: false, error: 'Admin sign-in is required to send status update emails.' },
      };
    }

    const dedupKey = `status:${bookingId}:${booking.status}:${booking.updatedAt || ''}`;
    if (sentEmailCache.has(dedupKey)) {
      return {
        statusCode: 200,
        payload: {
          ok: true,
          sent: false,
          skipped: true,
          reason: 'Status update email already sent for this update.',
        },
      };
    }

    const { subject, htmlContent, textContent } = buildBookingEmailContent({
      booking,
      settings,
      event: 'status_updated',
      siteOrigin,
    });

    const brevoResult = await sendViaBrevo({
      apiKey: brevoApiKey,
      senderEmail,
      senderName: settings?.companyName ? `${settings.companyName} Service Desk` : senderName,
      toEmail: booking.email,
      toName: booking.customerName,
      replyToEmail: settings?.email || senderEmail,
      subject,
      htmlContent,
      textContent,
    });

    rememberSentKey(dedupKey);
    return {
      statusCode: 200,
      payload: {
        ok: true,
        sent: true,
        recipient: booking.email,
        messageId: brevoResult?.messageId || '',
      },
    };
  }

  // event === 'resend' (Admin-only manual trigger)
  if (!adminCheck.isAdmin) {
    return {
      statusCode: 403,
      payload: { ok: false, sent: false, error: 'Admin sign-in is required to resend booking emails.' },
    };
  }

  const { subject, htmlContent, textContent } = buildBookingEmailContent({
    booking,
    settings,
    event: booking.status === 'Booking Confirmed' ? 'created' : 'status_updated',
    siteOrigin,
  });

  const brevoResult = await sendViaBrevo({
    apiKey: brevoApiKey,
    senderEmail,
    senderName: settings?.companyName ? `${settings.companyName} Service Desk` : senderName,
    toEmail: booking.email,
    toName: booking.customerName,
    replyToEmail: settings?.email || senderEmail,
    subject,
    htmlContent,
    textContent,
  });

  return {
    statusCode: 200,
    payload: {
      ok: true,
      sent: true,
      recipient: booking.email,
      messageId: brevoResult?.messageId || '',
    },
  };
}
