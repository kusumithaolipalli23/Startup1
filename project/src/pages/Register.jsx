import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/ui/Alert';

const STEPS = ['Account', 'Profile', 'Done'];

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    university: '', degree: '', year: '', role: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const validateStep0 = () => {
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!form.email.trim()) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email address.';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    return '';
  };

  const handleNext = () => {
    const err = validateStep0();
    if (err) { setError(err); return; }
    setStep(1);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error: err } = await signUp(form.email, form.password, form.fullName);
    if (err) {
      if (err.message?.includes('already registered')) {
        setError('An account with this email already exists. Please sign in.');
      } else {
        setError(err.message);
      }
      setLoading(false);
      setStep(0);
    } else {
      setStep(2);
      setLoading(false);
    }
  };

  const passwordStrength = () => {
    const p = form.password;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];
    return { score, label: labels[score - 1] || 'Weak', color: colors[score - 1] || '#ef4444' };
  };

  const strength = passwordStrength();

  return (
    <div className="auth-page" style={{ alignItems: 'flex-start', paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="orb orb-blue" style={{ width: 500, height: 500, top: '-150px', right: '-150px', opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 350, height: 350, bottom: '-100px', left: '-100px', opacity: 0.12 }} />

      <div className="auth-card animate-fade-in-up" style={{ maxWidth: 500 }}>
        {/* Logo */}
        <div className="auth-logo-wrap">
          <div style={{ width: 38, height: 38, background: 'var(--gradient-main)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-compass-fill text-white" style={{ fontSize: '1.1rem' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            CareerPilot AI
          </span>
        </div>

        {/* Step indicator */}
        {step < 2 && (
          <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
            {STEPS.slice(0, 2).map((s, i) => (
              <div key={s} className="d-flex align-items-center gap-2">
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: i <= step ? 'var(--gradient-main)' : 'var(--glass-bg)', border: `1px solid ${i <= step ? 'transparent' : 'var(--glass-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: i <= step ? '#fff' : 'var(--text-muted)', transition: 'var(--transition)' }}>
                  {i < step ? <i className="bi bi-check-lg" /> : i + 1}
                </div>
                <span style={{ fontSize: '0.82rem', color: i === step ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: i === step ? 600 : 400 }}>{s}</span>
                {i < 1 && <div style={{ width: 32, height: 1, background: i < step ? 'var(--primary)' : 'var(--glass-border)', transition: 'var(--transition)' }} />}
              </div>
            ))}
          </div>
        )}

        {error && <div className="mb-3"><Alert type="error" message={error} onClose={() => setError('')} /></div>}

        {/* Step 0 — Account */}
        {step === 0 && (
          <>
            <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.4rem' }}>Create Your Account</h2>
            <p style={{ textAlign: 'center', fontSize: '0.88rem', marginBottom: '2rem' }}>Start your AI-powered career journey today. Free forever.</p>
            <div className="mb-3">
              <label className="input-label">Full Name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} className="form-control-custom" placeholder="Your full name" autoComplete="name" />
            </div>
            <div className="mb-3">
              <label className="input-label">Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="form-control-custom" placeholder="you@example.com" autoComplete="email" />
            </div>
            <div className="mb-1">
              <label className="input-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'} name="password" value={form.password}
                  onChange={handleChange} className="form-control-custom" placeholder="Min. 8 characters"
                  autoComplete="new-password" style={{ paddingRight: '3rem' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}>
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
              </div>
              {strength && (
                <div className="d-flex align-items-center gap-2 mt-1">
                  {[1,2,3,4].map(n => <div key={n} style={{ flex: 1, height: 3, borderRadius: 2, background: n <= strength.score ? strength.color : 'var(--glass-border)', transition: 'var(--transition)' }} />)}
                  <span style={{ fontSize: '0.72rem', color: strength.color, fontWeight: 600, minWidth: 36 }}>{strength.label}</span>
                </div>
              )}
            </div>
            <div className="mb-4 mt-3">
              <label className="input-label">Confirm Password</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="form-control-custom" placeholder="Re-enter password" autoComplete="new-password" />
            </div>
            <button onClick={handleNext} className="btn-primary-custom" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.8rem' }}>
              Continue <i className="bi bi-arrow-right" />
            </button>
            <div className="text-center mt-4" style={{ fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
              <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: 600 }}>Sign in</Link>
            </div>
          </>
        )}

        {/* Step 1 — Profile */}
        {step === 1 && (
          <form onSubmit={handleSubmit} noValidate>
            <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.4rem' }}>Tell Us About Yourself</h2>
            <p style={{ textAlign: 'center', fontSize: '0.88rem', marginBottom: '2rem' }}>Help us personalize your career guidance.</p>
            <div className="mb-3">
              <label className="input-label">University / College</label>
              <input name="university" value={form.university} onChange={handleChange} className="form-control-custom" placeholder="e.g. IIT Bombay, NIT Trichy" />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="input-label">Degree / Branch</label>
                <select name="degree" value={form.degree} onChange={handleChange} className="form-select-custom">
                  <option value="">Select degree</option>
                  <option>B.Tech / B.E. — CSE</option>
                  <option>B.Tech / B.E. — ECE</option>
                  <option>B.Tech / B.E. — EEE</option>
                  <option>B.Tech / B.E. — Mechanical</option>
                  <option>B.Tech / B.E. — Civil</option>
                  <option>B.Tech / B.E. — IT</option>
                  <option>M.Tech / M.E.</option>
                  <option>MCA</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="input-label">Current Year</label>
                <select name="year" value={form.year} onChange={handleChange} className="form-select-custom">
                  <option value="">Select year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Final Year</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>
            <div className="mb-4">
              <label className="input-label">Career Goal</label>
              <select name="role" value={form.role} onChange={handleChange} className="form-select-custom">
                <option value="">What role are you targeting?</option>
                <option>Software Engineer</option>
                <option>Data Scientist / ML Engineer</option>
                <option>Full Stack Developer</option>
                <option>DevOps / Cloud Engineer</option>
                <option>Product Manager</option>
                <option>Business Analyst</option>
                <option>Cybersecurity Engineer</option>
                <option>Embedded Systems Engineer</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="d-flex gap-3">
              <button type="button" onClick={() => setStep(0)} className="btn-outline-custom" style={{ flex: 1, justifyContent: 'center' }}>
                <i className="bi bi-arrow-left" /> Back
              </button>
              <button type="submit" className="btn-primary-custom" disabled={loading} style={{ flex: 2, justifyContent: 'center', fontSize: '1rem', padding: '0.8rem' }}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating account...</> : <>Create Account <i className="bi bi-check2" /></>}
              </button>
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
              By creating an account you agree to our <a href="#" style={{ color: 'var(--primary-light)' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--primary-light)' }}>Privacy Policy</a>.
            </p>
          </form>
        )}

        {/* Step 2 — Success */}
        {step === 2 && (
          <div className="text-center animate-fade-in">
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <i className="bi bi-check-circle-fill" style={{ color: 'var(--success)', fontSize: '2rem' }} />
            </div>
            <h2 style={{ marginBottom: '0.75rem' }}>Account Created!</h2>
            <p style={{ marginBottom: '2rem' }}>
              Welcome to CareerPilot AI, <strong style={{ color: 'var(--text-primary)' }}>{form.fullName}</strong>! Your career journey starts now.
            </p>
            <button onClick={() => navigate('/dashboard')} className="btn-primary-custom" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.8rem' }}>
              Go to Dashboard <i className="bi bi-arrow-right" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
