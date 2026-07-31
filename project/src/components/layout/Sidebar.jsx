import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  {
    section: 'Main',
    items: [
      { icon: 'bi-grid-1x2-fill', label: 'Dashboard', to: '/dashboard' },
      { icon: 'bi-person-circle', label: 'My Profile', to: '/profile' },
    ],
  },
  {
    section: 'Career Tools',
    items: [
      { icon: 'bi-file-earmark-person-fill', label: 'Resume Builder', to: '/dashboard' },
      { icon: 'bi-camera-video-fill', label: 'Mock Interviews', to: '/dashboard' },
      { icon: 'bi-graph-up-arrow', label: 'Skill Assessment', to: '/dashboard' },
      { icon: 'bi-briefcase-fill', label: 'Job Board', to: '/dashboard' },
      { icon: 'bi-lightbulb-fill', label: 'Learning Paths', to: '/dashboard' },
    ],
  },
  {
    section: 'Account',
    items: [
      { icon: 'bi-gear-fill', label: 'Settings', to: '/settings' },
      { icon: 'bi-bell-fill', label: 'Notifications', to: '/dashboard' },
    ],
  },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? 'U';

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'active' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <i className="bi bi-compass-fill text-white" style={{ fontSize: '1.1rem' }} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              CareerPilot AI
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Career Platform</div>
          </div>
          <button className="btn-ghost ms-auto d-lg-none" onClick={onClose} style={{ padding: '0.25rem' }}>
            <i className="bi bi-x-lg" />
          </button>
        </div>

        {/* User mini-profile */}
        <div style={{ padding: '1rem 0.75rem', borderBottom: '1px solid var(--glass-border)' }}>
          <div className="d-flex align-items-center gap-2">
            <div className="avatar" style={{ width: 38, height: 38, fontSize: '0.9rem' }}>
              {profile?.avatar_url ? <img src={profile.avatar_url} alt="avatar" /> : initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {profile?.full_name || 'Student'}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.email}
              </div>
            </div>
            {profile?.is_premium && (
              <span className="badge-gradient ms-auto" style={{ fontSize: '0.65rem', padding: '0.2rem 0.55rem' }}>PRO</span>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ section, items }) => (
            <div key={section}>
              <div className="sidebar-section-label">{section}</div>
              {items.map(({ icon, label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className={`sidebar-link ${location.pathname === to && label !== 'Resume Builder' && label !== 'Mock Interviews' && label !== 'Skill Assessment' && label !== 'Job Board' && label !== 'Learning Paths' && label !== 'Notifications' ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <i className={`bi ${icon}`} />
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link mb-1" style={{ marginBottom: 4 }} onClick={onClose}>
            <i className="bi bi-house-fill" />
            Back to Website
          </Link>
          <button className="sidebar-link" onClick={handleSignOut} style={{ color: 'var(--error)' }}>
            <i className="bi bi-box-arrow-right" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
