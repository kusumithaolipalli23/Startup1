import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/layout/Sidebar';
import Alert from '../components/ui/Alert';
import { supabase } from '../lib/supabase';

const SKILL_OPTIONS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'SQL',
  'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'Machine Learning', 'Data Structures',
  'System Design', 'REST APIs', 'GraphQL', 'Git', 'Linux', 'Agile / Scrum',
];

export default function Profile() {
  const { user, profile, updateProfile } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState({ full_name: '', phone: '', university: '', degree: '', graduation_year: '', cgpa: '', bio: '', linkedin_url: '', github_url: '', portfolio_url: '', career_goal: '', skills: [] });
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        university: profile.university || '',
        degree: profile.degree || '',
        graduation_year: profile.graduation_year || '',
        cgpa: profile.cgpa || '',
        bio: profile.bio || '',
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        portfolio_url: profile.portfolio_url || '',
        career_goal: profile.career_goal || '',
        skills: profile.skills || [],
      });
    }
  }, [profile]);

  useEffect(() => {
    supabase.from('projects').select('*').eq('user_id', user?.id).order('created_at', { ascending: false })
      .then(({ data }) => setProjects(data || []));
  }, [user?.id]);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const toggleSkill = skill => {
    setForm(p => ({
      ...p,
      skills: p.skills.includes(skill) ? p.skills.filter(s => s !== skill) : [...p.skills, skill],
    }));
  };

  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    const { error } = await updateProfile(form);
    if (error) setAlert({ type: 'error', msg: error.message });
    else setAlert({ type: 'success', msg: 'Profile saved successfully!' });
    setSaving(false);
    setTimeout(() => setAlert(null), 4000);
  };

  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U';
  const completionFields = ['full_name', 'phone', 'university', 'degree', 'bio', 'career_goal', 'linkedin_url', 'github_url'];
  const completion = Math.round((completionFields.filter(f => form[f]).length / completionFields.length) * 100);

  const TABS = [
    { id: 'profile', label: 'Personal Info', icon: 'bi-person-fill' },
    { id: 'skills', label: 'Skills', icon: 'bi-lightning-charge-fill' },
    { id: 'links', label: 'Links & Social', icon: 'bi-link-45deg' },
    { id: 'projects', label: 'Projects', icon: 'bi-folder2-open' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="dashboard-main">
        {/* Topbar */}
        <div className="topbar">
          <button className="btn-ghost d-lg-none" onClick={() => setSidebarOpen(true)} style={{ padding: '0.4rem' }}>
            <i className="bi bi-list" style={{ fontSize: '1.4rem' }} />
          </button>
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>My Profile</div>
        </div>

        <div className="dashboard-content">
          <div className="row g-4">
            {/* Left column — profile card */}
            <div className="col-lg-3">
              <div className="glass-card-static" style={{ padding: '2rem', textAlign: 'center', borderRadius: 20 }}>
                <div className="avatar avatar-xl mx-auto mb-3" style={{ background: 'var(--gradient-main)' }}>
                  {profile?.avatar_url ? <img src={profile.avatar_url} alt="avatar" /> : initials}
                </div>
                <h4 style={{ fontWeight: 800, marginBottom: '0.25rem', fontSize: '1.1rem' }}>{form.full_name || 'Your Name'}</h4>
                <p style={{ fontSize: '0.82rem', marginBottom: '0.75rem' }}>{form.career_goal || 'Engineering Student'}</p>
                {form.university && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}><i className="bi bi-building me-1" />{form.university}</div>}
                {form.degree && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}><i className="bi bi-mortarboard me-1" />{form.degree}</div>}

                {/* Profile completion */}
                <div style={{ background: 'var(--glass-bg)', borderRadius: 12, padding: '1rem', marginBottom: '1.25rem' }}>
                  <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Profile Completion</span>
                    <span style={{ fontWeight: 700, color: completion >= 80 ? 'var(--success)' : 'var(--warning)' }}>{completion}%</span>
                  </div>
                  <div className="progress-custom">
                    <div className="progress-bar-custom" style={{ width: `${completion}%` }} />
                  </div>
                </div>

                {profile?.is_premium ? (
                  <span className="badge-gradient d-block text-center" style={{ padding: '0.5rem' }}><i className="bi bi-gem me-1" />Pro Member</span>
                ) : (
                  <button className="btn-primary-custom" style={{ width: '100%', justifyContent: 'center', fontSize: '0.88rem' }}>
                    <i className="bi bi-gem" /> Upgrade to Pro
                  </button>
                )}

                <div style={{ marginTop: '1.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Member since {new Date(user?.created_at || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="col-lg-9">
              {alert && <div className="mb-3"><Alert type={alert.type} message={alert.msg} onClose={() => setAlert(null)} /></div>}

              {/* Tabs */}
              <div className="d-flex gap-1 mb-4 flex-wrap" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 12, padding: '0.35rem' }}>
                {TABS.map(({ id, label, icon }) => (
                  <button key={id} onClick={() => setActiveTab(id)}
                    className={activeTab === id ? 'btn-primary-custom' : 'btn-ghost'}
                    style={{ fontSize: '0.85rem', padding: '0.45rem 1rem', flex: 1, justifyContent: 'center', ...(activeTab === id ? {} : { color: 'var(--text-secondary)' }) }}>
                    <i className={`bi ${icon}`} /> <span className="d-none d-sm-inline">{label}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleSave}>
                {/* Personal Info */}
                {activeTab === 'profile' && (
                  <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 18 }}>
                    <h5 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Personal Information</h5>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="input-label">Full Name</label>
                        <input name="full_name" value={form.full_name} onChange={handleChange} className="form-control-custom" placeholder="Your full name" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Phone Number</label>
                        <input name="phone" value={form.phone} onChange={handleChange} className="form-control-custom" placeholder="+91 98765 43210" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Email Address</label>
                        <input value={user?.email || ''} disabled className="form-control-custom" style={{ opacity: 0.5 }} />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Career Goal</label>
                        <input name="career_goal" value={form.career_goal} onChange={handleChange} className="form-control-custom" placeholder="e.g. Software Engineer at Google" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">University / College</label>
                        <input name="university" value={form.university} onChange={handleChange} className="form-control-custom" placeholder="e.g. IIT Bombay" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Degree / Branch</label>
                        <input name="degree" value={form.degree} onChange={handleChange} className="form-control-custom" placeholder="e.g. B.Tech CSE" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Graduation Year</label>
                        <select name="graduation_year" value={form.graduation_year} onChange={handleChange} className="form-select-custom">
                          <option value="">Select year</option>
                          {[2024, 2025, 2026, 2027, 2028].map(y => <option key={y}>{y}</option>)}
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">CGPA</label>
                        <input type="number" step="0.01" min="0" max="10" name="cgpa" value={form.cgpa} onChange={handleChange} className="form-control-custom" placeholder="e.g. 8.75" />
                      </div>
                      <div className="col-12">
                        <label className="input-label">Bio</label>
                        <textarea name="bio" value={form.bio} onChange={handleChange} className="form-control-custom" rows={3} placeholder="Write a short bio about yourself, your interests, and career aspirations..." style={{ resize: 'vertical' }} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Skills */}
                {activeTab === 'skills' && (
                  <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 18 }}>
                    <h5 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Technical Skills</h5>
                    <p style={{ fontSize: '0.88rem', marginBottom: '1.5rem' }}>Select all skills that apply. These are used for AI job matching and skill gap analysis.</p>
                    <div className="d-flex flex-wrap gap-2">
                      {SKILL_OPTIONS.map(skill => {
                        const selected = form.skills.includes(skill);
                        return (
                          <button
                            key={skill} type="button"
                            onClick={() => toggleSkill(skill)}
                            style={{ padding: '0.45rem 1rem', borderRadius: 99, fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer', transition: 'var(--transition)', background: selected ? 'var(--gradient-main)' : 'var(--glass-bg)', border: `1px solid ${selected ? 'transparent' : 'var(--glass-border)'}`, color: selected ? '#fff' : 'var(--text-secondary)' }}>
                            {selected && <i className="bi bi-check me-1" />}{skill}
                          </button>
                        );
                      })}
                    </div>
                    {form.skills.length > 0 && (
                      <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--glass-bg)', borderRadius: 12, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <i className="bi bi-info-circle me-2" />{form.skills.length} skill{form.skills.length > 1 ? 's' : ''} selected
                      </div>
                    )}
                  </div>
                )}

                {/* Links */}
                {activeTab === 'links' && (
                  <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 18 }}>
                    <h5 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Professional Links</h5>
                    <div className="d-flex flex-column gap-3">
                      {[
                        { name: 'linkedin_url', label: 'LinkedIn Profile', placeholder: 'https://linkedin.com/in/yourname', icon: 'bi-linkedin', color: '#0077b5' },
                        { name: 'github_url', label: 'GitHub Profile', placeholder: 'https://github.com/yourusername', icon: 'bi-github', color: '#fff' },
                        { name: 'portfolio_url', label: 'Portfolio Website', placeholder: 'https://yourportfolio.com', icon: 'bi-globe2', color: '#06b6d4' },
                      ].map(({ name, label, placeholder, icon, color }) => (
                        <div key={name}>
                          <label className="input-label">{label}</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                            <div style={{ width: 44, height: '100%', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRight: 'none', borderRadius: '12px 0 0 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0.75rem', flexShrink: 0 }}>
                              <i className={`bi ${icon}`} style={{ color }} />
                            </div>
                            <input name={name} value={form[name]} onChange={handleChange} className="form-control-custom" placeholder={placeholder} style={{ borderRadius: '0 12px 12px 0', borderLeft: 'none' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {activeTab === 'projects' && (
                  <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 18 }}>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <h5 style={{ fontWeight: 700, margin: 0 }}>Portfolio Projects</h5>
                      <button type="button" className="btn-primary-custom" style={{ fontSize: '0.85rem', padding: '0.45rem 1rem' }}>
                        <i className="bi bi-plus-lg" /> Add Project
                      </button>
                    </div>
                    {projects.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                        <i className="bi bi-folder2-open" style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'block', opacity: 0.4 }} />
                        <p style={{ fontSize: '0.92rem' }}>No projects yet. Add your first project to boost your profile.</p>
                      </div>
                    ) : projects.map(p => (
                      <div key={p.id} className="glass-card mb-3" style={{ padding: '1.25rem' }}>
                        <div className="d-flex align-items-start justify-content-between gap-2">
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{p.title}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{p.description}</div>
                            <div className="d-flex flex-wrap gap-1">
                              {(p.tech_stack || []).map(t => <span key={t} className="badge-glass" style={{ fontSize: '0.72rem' }}>{t}</span>)}
                            </div>
                          </div>
                          <div className="d-flex gap-1">
                            {p.github_url && <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: '0.3rem' }}><i className="bi bi-github" /></a>}
                            {p.live_url && <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: '0.3rem' }}><i className="bi bi-box-arrow-up-right" /></a>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab !== 'projects' && (
                  <div className="d-flex justify-content-end mt-3">
                    <button type="submit" className="btn-primary-custom" disabled={saving} style={{ fontSize: '0.95rem', padding: '0.7rem 2rem' }}>
                      {saving ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : <><i className="bi bi-check2-circle me-2" />Save Changes</>}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
