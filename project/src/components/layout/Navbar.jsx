import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  return (
    <nav className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          {/* Brand */}
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
            <div style={{ width: 34, height: 34, background: 'var(--gradient-main)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="bi bi-compass-fill text-white" style={{ fontSize: '1.1rem' }} />
            </div>
            <span className="navbar-brand-text">CareerPilot AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="d-none d-lg-flex align-items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className={`nav-link-custom ${isActive(to) ? 'active' : ''}`}>{label}</Link>
            ))}
          </div>

          {/* Actions */}
          <div className="d-none d-lg-flex align-items-center gap-2">
            {user ? (
              <>
                <Link to="/dashboard" className="btn-outline-custom" style={{ padding: '0.5rem 1.25rem', fontSize: '0.88rem' }}>
                  <i className="bi bi-grid-1x2" /> Dashboard
                </Link>
                <button onClick={handleSignOut} className="btn-ghost" style={{ fontSize: '0.88rem' }}>
                  <i className="bi bi-box-arrow-right" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost" style={{ fontSize: '0.9rem' }}>Sign In</Link>
                <Link to="/register" className="btn-primary-custom" style={{ padding: '0.55rem 1.4rem', fontSize: '0.9rem' }}>
                  Get Started <i className="bi bi-arrow-right" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="btn-ghost d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ padding: '0.5rem' }}
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} style={{ fontSize: '1.4rem' }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="glass-card-static mt-2 p-3 animate-fade-in" style={{ borderRadius: 12 }}>
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className={`nav-link-custom d-block mb-1 ${isActive(to) ? 'active' : ''}`}>{label}</Link>
            ))}
            <div className="divider my-2" />
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link-custom d-block mb-1"><i className="bi bi-grid-1x2 me-2" />Dashboard</Link>
                <button onClick={handleSignOut} className="nav-link-custom d-block w-100 text-start"><i className="bi bi-box-arrow-right me-2" />Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link-custom d-block mb-1">Sign In</Link>
                <Link to="/register" className="btn-primary-custom d-block text-center mt-2">Get Started</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
