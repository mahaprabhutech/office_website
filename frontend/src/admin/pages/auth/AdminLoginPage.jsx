import { useState } from 'react';
import { Navigate, useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import LoginBrand from './LoginBrand';
import './login.css';
import './art.css';

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />;

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setVisible(false);
    setError('');
    try {
      await login(data.get('email'), data.get('password'));
      nav(location.state?.from?.pathname || '/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to the website server.');
      setBusy(false);
    }
  }

  return (
    <main className="mti-login" aria-labelledby="signin-title">
      <LoginBrand />
      <section className="signin-panel" aria-labelledby="signin-title">
        <Link className="signin-back" to="/">
          <ArrowLeft />
          Back to website
        </Link>
        <form className="login-form admin-login-card" onSubmit={submit} method="post">
          <div className="signin-kicker">Website administration</div>
          <h1 id="signin-title">Welcome back</h1>
          <p className="signin-subtitle">Sign in to manage the Mahaprabhu Tech website.</p>
          {error && (
            <div className="signin-notice" role="alert">
              {error}
            </div>
          )}
          <label htmlFor="work-email">Email address</label>
          <div className="signin-field">
            <Mail aria-hidden="true" />
            <input
              type="email"
              id="work-email"
              name="email"
              autoComplete="username"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              placeholder="name@company.com"
              maxLength={255}
            />
          </div>
          <label htmlFor="work-password">Password</label>
          <div className="signin-field">
            <LockKeyhole aria-hidden="true" />
            <input
              type={visible ? 'text' : 'password'}
              id="work-password"
              name="password"
              autoComplete="current-password"
              required
              placeholder="Enter your password"
            />
            <button
              type="button"
              className={'signin-reveal' + (visible ? ' is-visible' : '')}
              aria-label={visible ? 'Hide password' : 'Show password'}
              aria-controls="work-password"
              onClick={() => setVisible(!visible)}
            >
              <Eye size={20} aria-hidden="true" />
              <EyeOff size={20} aria-hidden="true" />
            </button>
          </div>
          <button type="submit" className="signin-submit" disabled={busy}>
            <span>{busy ? 'Signing in…' : 'Sign in to dashboard'}</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <p className="signin-note">
            <ShieldCheck aria-hidden="true" />
            <span>Need access? Contact your website administrator.</span>
          </p>
        </form>
        <footer className="signin-footer">
          © {new Date().getFullYear()} Mahaprabhu Tech Innovation Private Limited
        </footer>
      </section>
    </main>
  );
}
