import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/layout/Sidebar';
import Alert from '../components/ui/Alert';
import { supabase } from '../lib/supabase';

function Section({ title, desc, children }) {
  return (
    <div className="glass-card-static mb-4" style={{ padding: '2rem', borderRadius: 18 }}>
      <div className="mb-4" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        <h5 style={{ fontWeight: 700, margin: 0 }}>{title}</h5>
        {desc && <p style={{ fontSize: '0.88rem', margin: '0.3rem 0 0' }}>{desc}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange, label, desc }) {
  return (
    <div className="d-flex align-items-center justify-content-between py-2">
      <div>
        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{label}</div>
        {desc && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{desc}</div>}
      </div>
      <div
        onClick={onChange}
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && onChange()}
        style={{ width: 44, height: 24, borderRadius: 12, background: checked ? 'var(--gradient-main)' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: 'background 0.3s', flexShrink: 0 }}>
        <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: checked ? 23 : 3, transition: 'left 0.3s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
      </div>
    </div>
  );
}

export default function Settings() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [alert, setAlert] = useState(null);
  const [activeTab, setActiveTab] = useState('account');

  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [passLoading, setPassLoading] = useState(false);

  const [notifications, setNotifications] = useState({
    jobAlerts: true, interviewReminders: true, weeklyReport: true,
    courseUpdates: false, marketingEmails: false, smsAlerts: false,
  });

  const [privacy, setPrivacy] = useState({
    profilePublic: true, skillsPublic: true, projectsPublic: true,
    showOnLeaderboard: false, shareDataWithRecruiters: true,
  });

  const [deleteConfirm, setDeleteConfirm] = useState('');

  const toggleNotif = key => setNotifications(p => ({ ...p, [key]: !p[key] }));
  const togglePrivacy = key => setPrivacy(p => ({ ...p, [key]: !p[key] }));

  const handlePasswordChange = async e => {
    e.preventDefault();
    if (passwords.newPass.length < 8) { setAlert({ type: 'error', msg: 'New password must be at least 8 characters.' }); return; }
    if (passwords.newPass !== passwords.confirm) { setAlert({ type: 'error', msg: 'New passwords do not match.' }); return; }
    setPassLoading(true);
    const { error } = await supabase.auth.updateUser({ password: passwords.newPass });
    if (error) setAlert({ type: 'error', msg: error.message });
    else { setAlert({ type: 'success', msg: 'Password updated successfully.' }); setPasswords({ current: '', newPass: '', confirm: '' }); }
    setPassLoading(false);
    setTimeout(() => setAlert(null), 4000);
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'DELETE') { setAlert({ type: 'error', msg: 'Please type DELETE to confirm.' }); return; }
    await signOut();
    navigate('/');
  };

  const TABS = [
    { id: 'account', label: 'Account', icon: 'bi-person-gear' },
    { id: 'notifications', label: 'Notifications', icon: 'bi-bell' },
    { id: 'privacy', label: 'Privacy', icon: 'bi-shield-check' },
    { id: 'danger', label: 'Danger Zone', icon: 'bi-exclamation-triangle' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="dashboard-main">
        <div className="topbar">
          <button className="btn-ghost d-lg-none" onClick={() => setSidebarOpen(true)} style={{ padding: '0.4rem' }}>
            <i className="bi bi-list" style={{ fontSize: '1.4rem' }} />
          </button>
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>Settings</div>
        </div>

        <div className="dashboard-content">
          <div className="row g-4">
            {/* Tab list */}
            <div className="col-lg-3">
              <div className="glass-card-static" style={{ padding: '0.5rem', borderRadius: 16 }}>
                {TABS.map(({ id, label, icon }) => (
                  <button key={id} onClick={() => setActiveTab(id)} className={`sidebar-link w-100 ${activeTab === id ? 'active' : ''}`} style={id === 'danger' && activeTab === id ? { color: 'var(--error)' } : {}}>
                    <i className={`bi ${icon}`} />{label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <div className="col-lg-9">
              {alert && <div className="mb-3"><Alert type={alert.type} message={alert.msg} onClose={() => setAlert(null)} /></div>}

              {/* Account */}
              {activeTab === 'account' && (
                <>
                  <Section title="Account Details" desc="Your login information.">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="input-label">Email Address</label>
                        <input value={user?.email || ''} disabled className="form-control-custom" style={{ opacity: 0.5 }} />
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Contact support to change your email address.</div>
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Account Type</label>
                        <div className="form-control-custom d-flex align-items-center gap-2" style={{ opacity: 0.6 }}>
                          <i className="bi bi-person-circle" /> Student Account
                        </div>
                      </div>
                    </div>
                  </Section>

                  <Section title="Change Password" desc="Use a strong password with at least 8 characters.">
                    <form onSubmit={handlePasswordChange}>
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="input-label">New Password</label>
                          <input type="password" value={passwords.newPass} onChange={e => setPasswords(p => ({ ...p, newPass: e.target.value }))} className="form-control-custom" placeholder="New password (min. 8 characters)" autoComplete="new-password" />
                        </div>
                        <div className="col-12">
                          <label className="input-label">Confirm New Password</label>
                          <input type="password" value={passwords.confirm} onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))} className="form-control-custom" placeholder="Re-enter new password" autoComplete="new-password" />
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn-primary-custom" disabled={passLoading} style={{ fontSize: '0.92rem' }}>
                            {passLoading ? <><span className="spinner-border spinner-border-sm me-2" />Updating...</> : <><i className="bi bi-lock-fill me-2" />Update Password</>}
                          </button>
                        </div>
                      </div>
                    </form>
                  </Section>

                  <Section title="Subscription Plan">
                    <div className="d-flex align-items-center justify-content-between p-3 mb-3" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>Free Plan</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>5 mock interviews/month · Basic features</div>
                      </div>
                      <button className="btn-primary-custom" style={{ fontSize: '0.85rem', padding: '0.5rem 1.25rem' }}>
                        <i className="bi bi-gem me-1" /> Upgrade to Pro
                      </button>
                    </div>
                  </Section>
                </>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <Section title="Notification Preferences" desc="Control what you hear from us and how.">
                  <div className="d-flex flex-column" style={{ gap: '0.25rem' }}>
                    <Toggle checked={notifications.jobAlerts} onChange={() => toggleNotif('jobAlerts')} label="Job & Internship Alerts" desc="New job matches based on your profile" />
                    <div className="divider" />
                    <Toggle checked={notifications.interviewReminders} onChange={() => toggleNotif('interviewReminders')} label="Interview Reminders" desc="Reminders for scheduled mock interviews" />
                    <div className="divider" />
                    <Toggle checked={notifications.weeklyReport} onChange={() => toggleNotif('weeklyReport')} label="Weekly Career Progress Report" desc="Your career score and activity summary" />
                    <div className="divider" />
                    <Toggle checked={notifications.courseUpdates} onChange={() => toggleNotif('courseUpdates')} label="Course Updates" desc="New courses and learning content" />
                    <div className="divider" />
                    <Toggle checked={notifications.marketingEmails} onChange={() => toggleNotif('marketingEmails')} label="Marketing & Promotions" desc="Special offers and platform announcements" />
                    <div className="divider" />
                    <Toggle checked={notifications.smsAlerts} onChange={() => toggleNotif('smsAlerts')} label="SMS Alerts" desc="Important alerts via text message" />
                  </div>
                  <div className="mt-4">
                    <button onClick={() => setAlert({ type: 'success', msg: 'Notification preferences saved.' })} className="btn-primary-custom" style={{ fontSize: '0.92rem' }}>
                      <i className="bi bi-check2-circle me-2" />Save Preferences
                    </button>
                  </div>
                </Section>
              )}

              {/* Privacy */}
              {activeTab === 'privacy' && (
                <Section title="Privacy Settings" desc="Control how your information is visible to others.">
                  <div className="d-flex flex-column" style={{ gap: '0.25rem' }}>
                    <Toggle checked={privacy.profilePublic} onChange={() => togglePrivacy('profilePublic')} label="Public Profile" desc="Recruiters can discover your profile" />
                    <div className="divider" />
                    <Toggle checked={privacy.skillsPublic} onChange={() => togglePrivacy('skillsPublic')} label="Show Skills Publicly" desc="Display your skills on your public profile" />
                    <div className="divider" />
                    <Toggle checked={privacy.projectsPublic} onChange={() => togglePrivacy('projectsPublic')} label="Show Projects Publicly" desc="Display your portfolio on your public profile" />
                    <div className="divider" />
                    <Toggle checked={privacy.showOnLeaderboard} onChange={() => togglePrivacy('showOnLeaderboard')} label="Show on Leaderboard" desc="Appear in the platform's career score leaderboard" />
                    <div className="divider" />
                    <Toggle checked={privacy.shareDataWithRecruiters} onChange={() => togglePrivacy('shareDataWithRecruiters')} label="Share Profile with Recruiters" desc="Allow partner recruiters to view your profile" />
                  </div>
                  <div className="mt-4">
                    <button onClick={() => setAlert({ type: 'success', msg: 'Privacy settings saved.' })} className="btn-primary-custom" style={{ fontSize: '0.92rem' }}>
                      <i className="bi bi-shield-check me-2" />Save Privacy Settings
                    </button>
                  </div>
                </Section>
              )}

              {/* Danger Zone */}
              {activeTab === 'danger' && (
                <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 18, borderColor: 'rgba(239,68,68,0.3)' }}>
                  <div className="mb-4" style={{ borderBottom: '1px solid rgba(239,68,68,0.2)', paddingBottom: '1rem' }}>
                    <h5 style={{ fontWeight: 700, color: 'var(--error)', margin: 0 }}><i className="bi bi-exclamation-triangle-fill me-2" />Danger Zone</h5>
                    <p style={{ fontSize: '0.88rem', margin: '0.3rem 0 0' }}>These actions are permanent and cannot be undone.</p>
                  </div>

                  <div className="p-3 mb-3" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 12 }}>
                    <div className="d-flex align-items-start justify-content-between gap-3">
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Sign Out from All Devices</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Sign out from all active sessions on all devices.</div>
                      </div>
                      <button onClick={async () => { await signOut(); navigate('/'); }} className="btn-outline-custom" style={{ borderColor: 'rgba(239,68,68,0.4)', color: 'var(--error)', flexShrink: 0, fontSize: '0.85rem' }}>
                        Sign Out All
                      </button>
                    </div>
                  </div>

                  <div className="p-3" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 12 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--error)', marginBottom: '0.5rem' }}>Delete Account</div>
                    <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>Permanently delete your account and all associated data. This action cannot be reversed.</p>
                    <label className="input-label">Type <strong style={{ color: 'var(--error)' }}>DELETE</strong> to confirm</label>
                    <input value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} className="form-control-custom mb-3" placeholder="Type DELETE here" />
                    <button
                      onClick={handleDeleteAccount}
                      disabled={deleteConfirm !== 'DELETE'}
                      style={{ background: deleteConfirm === 'DELETE' ? 'var(--error)' : 'rgba(239,68,68,0.15)', color: deleteConfirm === 'DELETE' ? '#fff' : 'rgba(239,68,68,0.4)', border: 'none', borderRadius: 10, padding: '0.6rem 1.5rem', fontWeight: 600, fontSize: '0.9rem', cursor: deleteConfirm === 'DELETE' ? 'pointer' : 'not-allowed', transition: 'var(--transition)' }}>
                      <i className="bi bi-trash-fill me-2" />Delete Account Permanently
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
