import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processBookingEmailRequest } from './api/_lib/bookingEmailHandler.js';

function devBookingEmailApiPlugin() {
  return {
    name: 'dev-booking-email-api',
    configureServer(server) {
      server.middlewares.use('/api/send-booking-email', async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'POST') {
          return next();
        }
        try {
          const env = loadEnv(server.config.mode, process.cwd(), '');
          let body = {};
          if (req.method === 'POST') {
            const chunks = [];
            for await (const chunk of req) {
              chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
            }
            const raw = Buffer.concat(chunks).toString('utf8').trim();
            body = raw ? JSON.parse(raw) : {};
          }
          const result = await processBookingEmailRequest({
            method: req.method,
            headers: req.headers,
            body,
            env,
          });
          res.statusCode = result.statusCode;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(result.payload));
        } catch (err) {
          console.error('[dev-api/send-booking-email] Error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: false,
              sent: false,
              error: err?.message || 'Local dev email API error.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devBookingEmailApiPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
