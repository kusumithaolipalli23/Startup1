import { Link } from 'react-router-dom';

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'About', to: '/about' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/contact' },
  ],
  'For Students': [
    { label: 'Resume Builder', to: '/features' },
    { label: 'Mock Interviews', to: '/features' },
    { label: 'Skill Assessment', to: '/features' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
    { label: 'Cookie Policy', to: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none mb-3">
              <div style={{ width: 36, height: 36, background: 'var(--gradient-main)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className="bi bi-compass-fill text-white" style={{ fontSize: '1.1rem' }} />
              </div>
              <span className="footer-brand">CareerPilot AI</span>
            </Link>
            <p style={{ fontSize: '0.9rem', maxWidth: 300 }}>
              Navigate Your Future with AI. The most trusted AI-powered career ecosystem for engineering students.
            </p>
            <div className="d-flex gap-2 mt-3">
              {[
                { icon: 'bi-twitter-x', href: '#' },
                { icon: 'bi-linkedin', href: '#' },
                { icon: 'bi-github', href: '#' },
                { icon: 'bi-youtube', href: '#' },
              ].map(({ icon, href }) => (
                <a
                  key={icon}
                  href={href}
                  className="btn-ghost"
                  style={{ width: 36, height: 36, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, border: '1px solid var(--glass-border)' }}
                >
                  <i className={`bi ${icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className="col-lg-2 col-md-3 col-6">
              <h6 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                {heading}
              </h6>
              <ul className="list-unstyled m-0">
                {links.map(({ label, to }) => (
                  <li key={label} className="mb-2">
                    <Link to={to} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                      onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider" />

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 pt-3">
          <p style={{ fontSize: '0.85rem', margin: 0 }}>
            &copy; {new Date().getFullYear()} CareerPilot AI. All rights reserved.
          </p>
          <p style={{ fontSize: '0.85rem', margin: 0 }}>
            Built with <i className="bi bi-heart-fill" style={{ color: 'var(--error)', fontSize: '0.75rem' }} /> for engineering students worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
