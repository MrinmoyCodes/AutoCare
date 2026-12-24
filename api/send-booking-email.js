import { processBookingEmailRequest } from './_lib/bookingEmailHandler.js';

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {};
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  try {
    const body = req.method === 'POST' ? await readJsonBody(req) : {};
    const result = await processBookingEmailRequest({
      method: req.method,
      headers: req.headers,
      body,
      env: process.env,
    });
    return res.status(result.statusCode).json(result.payload);
  } catch (err) {
    console.error('[api/send-booking-email] Error:', err);
    return res.status(500).json({
      ok: false,
      sent: false,
      error: err?.message || 'Failed to process booking email notification.',
    });
  }
}
