import { useState } from 'react';
import { Navigate, useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, LockKeyhole } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { Alert } from '../../components/Common';
export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth(),
    nav = useNavigate(),
    location = useLocation();
  const [visible, setVisible] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />;
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const data = new FormData(e.currentTarget);
    try {
      await login(data.get('email'), data.get('password'));
      nav(location.state?.from?.pathname || '/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to the website server.');
      setBusy(false);
    }
  }
  return (
    <main className="admin-login-page">
      <section className="desk-scene">
        <span className="login-sign">
          <img src="/art/brand-symbol.webp" alt="" />
          Mahaprabhu Tech
        </span>
        <div>
          <span>Mahaprabhu Tech Innovation</span>
          <h1>
            Technology
            <br />
            rooted in <em>seva.</em>
          </h1>
        </div>
      </section>
      <div className="admin-login-panel">
        <Link className="login-back" to="/">
          <ArrowLeft />
          Back to website
        </Link>
        <form className="admin-login-card" onSubmit={submit}>
          <img src="/art/brand-symbol.webp" alt="Mahaprabhu Tech" />
          <span>Website administration</span>
          <h2>Welcome back</h2>
          <p>Sign in to manage the Mahaprabhu Tech website.</p>
          <label htmlFor="work-email">Email address</label>
          <div className="login-input">
            <Mail />
            <input
              type="email"
              id="work-email"
              name="email"
              autoComplete="username"
              required
              placeholder="name@company.com"
            />
          </div>
          <label htmlFor="work-password">Password</label>
          <div className="login-input">
            <LockKeyhole />
            <input
              type={visible ? 'text' : 'password'}
              id="work-password"
              autoComplete="current-password"
              name="password"
              required
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="tool-btn"
              aria-label={visible ? 'Hide password' : 'Show password'}
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <Alert>{error}</Alert>
          <button type="submit" className="desk-btn" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
            <ArrowRight />
          </button>
          <small>Need access? Contact your website administrator.</small>
        </form>
      </div>
    </main>
  );
}
