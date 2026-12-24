import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, LogIn, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Logo from '../components/Logo';
import Button from '../components/Button';

export default function AdminLogin() {
  const { settings, loginAdmin } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useDocumentTitle(
    `Admin Login | ${settings.companyName}`,
    'Sign in to the AutoCare administrative dashboard.'
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      await loginAdmin(email, password);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@autocare.com');
    setPassword('Admin@123');
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <Logo customLogoUrl={settings.logoUrl} companyName={settings.companyName} />
        </div>

        <h1 style={{ fontSize: '1.45rem', textAlign: 'center', marginBottom: 6 }}>
          Admin Dashboard Login
        </h1>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: 20 }}>
          Sign in to manage bookings, services, customers, blog posts, and website settings.
        </p>

        <div className="admin-demo-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <strong style={{ color: 'var(--navy-primary)' }}>Demo Credentials</strong>
            <button
              type="button"
              onClick={fillDemo}
              style={{
                border: 'none',
                background: 'var(--orange-soft)',
                color: 'var(--orange-primary)',
                padding: '3px 9px',
                borderRadius: 6,
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Sparkles size={12} /> Auto-fill
            </button>
          </div>
          <div>Email: <code>admin@autocare.com</code></div>
          <div>Password: <code>Admin@123</code></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="admin-email"
                type="email"
                className="form-control"
                style={{ paddingLeft: 38 }}
                placeholder="admin@autocare.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="admin-password"
                type={showPwd ? 'text' : 'password'}
                className="form-control"
                style={{ paddingLeft: 38, paddingRight: 40 }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <Button type="submit" block size="lg" style={{ marginTop: 8 }} disabled={submitting}>
            <LogIn size={18} /> {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.86rem',
              fontWeight: 500,
              color: 'var(--text-muted)',
            }}
          >
            <ArrowLeft size={15} /> Back to {settings.companyName} Website
          </Link>
        </div>
      </div>
    </div>
  );
}
