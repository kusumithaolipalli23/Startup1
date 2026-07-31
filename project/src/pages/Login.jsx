import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/ui/Alert';

export default function Login() {
  const { signIn, resetPassword } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStatus, setForgotStatus] = useState(null);
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleLogin = async e => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please enter your email and password.'); return; }
    setLoading(true);
    setError('');
    const { error: err } = await signIn(form.email, form.password);
    if (err) {
      setError(err.message === 'Invalid login credentials' ? 'Incorrect email or password. Please try again.' : err.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  const handleForgot = async e => {
    e.preventDefault();
    if (!forgotEmail) { setForgotStatus({ type: 'error', msg: 'Please enter your email address.' }); return; }
    setForgotLoading(true);
    const { error: err } = await resetPassword(forgotEmail);
    if (err) setForgotStatus({ type: 'error', msg: err.message });
    else setForgotStatus({ type: 'success', msg: 'Password reset link sent! Check your inbox.' });
    setForgotLoading(false);
  };

  return (
    <div className="auth-page">
      {/* Background orbs */}
      <div className="orb orb-blue" style={{ width: 500, height: 500, top: '-150px', left: '-150px', opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: '-150px', right: '-100px', opacity: 0.15 }} />

      <div className="auth-card animate-fade-in-up">
        {/* Logo */}
        <div className="auth-logo-wrap">
          <div style={{ width: 38, height: 38, background: 'var(--gradient-main)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-compass-fill text-white" style={{ fontSize: '1.1rem' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            CareerPilot AI
          </span>
        </div>

        {!forgotMode ? (
          <>
            <h2 style={{ fontSize: '1.6rem', textAlign: 'center', marginBottom: '0.4rem' }}>Welcome Back</h2>
            <p style={{ textAlign: 'center', fontSize: '0.9rem', marginBottom: '2rem' }}>Sign in to continue your career journey.</p>

            {error && <div className="mb-3"><Alert type="error" message={error} onClose={() => setError('')} /></div>}

            <form onSubmit={handleLogin} noValidate>
              <div className="mb-3">
                <label className="input-label">Email Address</label>
                <input
                  type="email" name="email" value={form.email}
                  onChange={handleChange}
                  className="form-control-custom"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="mb-1">
                <label className="input-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password" value={form.password}
                    onChange={handleChange}
                    className="form-control-custom"
                    placeholder="Your password"
                    autoComplete="current-password"
                    required
                    style={{ paddingRight: '3rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                </div>
              </div>
              <div className="text-end mb-4">
                <button type="button" onClick={() => setForgotMode(true)} style={{ background: 'none', border: 'none', color: 'var(--primary-light)', fontSize: '0.85rem', cursor: 'pointer', padding: 0 }}>
                  Forgot password?
                </button>
              </div>
              <button type="submit" className="btn-primary-custom w-full" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.8rem' }}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Signing in...</> : <>Sign In <i className="bi bi-arrow-right" /></>}
              </button>
            </form>

            <div className="text-center mt-4" style={{ fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Don't have an account? </span>
              <Link to="/register" style={{ color: 'var(--primary-light)', fontWeight: 600 }}>Create one free</Link>
            </div>
          </>
        ) : (
          <>
            <button onClick={() => { setForgotMode(false); setForgotStatus(null); }} className="btn-ghost mb-3" style={{ padding: '0.3rem 0' }}>
              <i className="bi bi-arrow-left" /> Back to Sign In
            </button>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Reset Password</h2>
            <p style={{ fontSize: '0.9rem', marginBottom: '2rem' }}>Enter your email and we'll send you a reset link.</p>

            {forgotStatus && <div className="mb-3"><Alert type={forgotStatus.type} message={forgotStatus.msg} /></div>}

            {!forgotStatus?.type !== 'success' && (
              <form onSubmit={handleForgot} noValidate>
                <div className="mb-4">
                  <label className="input-label">Email Address</label>
                  <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} className="form-control-custom" placeholder="you@example.com" autoComplete="email" required />
                </div>
                <button type="submit" className="btn-primary-custom w-full" disabled={forgotLoading} style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.8rem' }}>
                  {forgotLoading ? <><span className="spinner-border spinner-border-sm me-2" />Sending...</> : <>Send Reset Link <i className="bi bi-send-fill" /></>}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
