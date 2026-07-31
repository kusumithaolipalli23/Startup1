import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';
import Sidebar from '../components/layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const SKILL_DATA = [
  { name: 'Jan', score: 52 }, { name: 'Feb', score: 58 }, { name: 'Mar', score: 63 },
  { name: 'Apr', score: 69 }, { name: 'May', score: 74 }, { name: 'Jun', score: 78 },
  { name: 'Jul', score: 82 },
];

const INTERVIEW_DATA = [
  { name: 'Mon', sessions: 2 }, { name: 'Tue', sessions: 5 }, { name: 'Wed', sessions: 3 },
  { name: 'Thu', sessions: 7 }, { name: 'Fri', sessions: 4 }, { name: 'Sat', sessions: 6 }, { name: 'Sun', sessions: 1 },
];

const ACTIVITIES = [
  { icon: 'bi-camera-video-fill', color: '#2563eb', bg: 'rgba(37,99,235,0.12)', text: 'Completed AI Mock Interview — React JS', time: '2 hours ago' },
  { icon: 'bi-file-earmark-check-fill', color: '#10b981', bg: 'rgba(16,185,129,0.12)', text: 'Resume optimized — ATS score improved to 94%', time: '5 hours ago' },
  { icon: 'bi-graph-up-arrow', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)', text: 'Skill Assessment completed — DSA: Advanced', time: 'Yesterday' },
  { icon: 'bi-briefcase-fill', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', text: 'Applied to Software Engineer at TCS Digital', time: 'Yesterday' },
  { icon: 'bi-book-fill', color: '#06b6d4', bg: 'rgba(6,182,212,0.12)', text: 'Enrolled in "System Design Fundamentals" course', time: '2 days ago' },
];

const JOBS = [
  { company: 'Google', role: 'Software Engineer — L3', match: 94, logo: 'G', color: '#4285f4', type: 'Full-time' },
  { company: 'Microsoft', role: 'SDE 1 — Azure', match: 88, logo: 'M', color: '#00a4ef', type: 'Full-time' },
  { company: 'Flipkart', role: 'Backend Engineer', match: 91, logo: 'F', color: '#f74040', type: 'Full-time' },
  { company: 'Razorpay', role: 'Full Stack Intern', match: 97, logo: 'R', color: '#3395ff', type: 'Internship' },
];

const CUSTOM_TOOLTIP = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)', borderRadius: 8, padding: '0.6rem 0.9rem', fontSize: '0.82rem' }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
      <div style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{payload[0].value}{payload[0].name === 'score' ? '' : ' sessions'}</div>
    </div>
  );
};

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [courses, setCourses] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);

  const firstName = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Student';

  useEffect(() => {
    async function load() {
      const [{ data: notifData }, { data: courseData }] = await Promise.all([
        supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('courses').select('*').limit(4),
      ]);
      setNotifications(notifData || []);
      setCourses(courseData || []);
    }
    load();
  }, []);

  const STATS = [
    { icon: 'bi-stars', label: 'Career Score', value: '78/100', change: '+5 this week', color: '#2563eb', bg: 'rgba(37,99,235,0.12)' },
    { icon: 'bi-file-earmark-person-fill', label: 'Resume ATS Score', value: '94%', change: '+12% vs last scan', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { icon: 'bi-camera-video-fill', label: 'Mock Interviews', value: '14', change: '4 this week', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
    { icon: 'bi-briefcase-fill', label: 'Jobs Applied', value: '7', change: '3 under review', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  ];

  const SKILLS = [
    { label: 'Data Structures', pct: 85 },
    { label: 'System Design', pct: 62 },
    { label: 'React / Frontend', pct: 78 },
    { label: 'SQL / Databases', pct: 70 },
    { label: 'Problem Solving', pct: 88 },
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
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Dashboard
            </div>
          </div>
          {/* Search */}
          <div className="d-none d-md-flex align-items-center gap-2" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 10, padding: '0.4rem 0.9rem', flex: 1, maxWidth: 300 }}>
            <i className="bi bi-search" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }} />
            <input placeholder="Search jobs, courses..." style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.88rem', width: '100%' }} />
          </div>
          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button className="btn-ghost" onClick={() => setNotifOpen(!notifOpen)} style={{ position: 'relative', padding: '0.5rem' }}>
              <i className="bi bi-bell-fill" style={{ fontSize: '1.1rem' }} />
              {notifications.some(n => !n.is_read) && <span className="notification-dot" />}
            </button>
            {notifOpen && (
              <div className="glass-card-static animate-fade-in" style={{ position: 'absolute', right: 0, top: '110%', width: 320, borderRadius: 14, zIndex: 999, overflow: 'hidden' }}>
                <div className="d-flex align-items-center justify-content-between p-3" style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Notifications</span>
                  <button className="btn-ghost" onClick={() => setNotifOpen(false)} style={{ padding: '0.2rem' }}><i className="bi bi-x-lg" /></button>
                </div>
                <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>No notifications yet</div>
                  ) : notifications.map(n => (
                    <div key={n.id} className={`notification-item ${!n.is_read ? 'unread' : ''}`} style={{ paddingLeft: n.is_read ? '1rem' : '1.5rem' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{n.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{n.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Profile */}
          <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div className="avatar" style={{ width: 34, height: 34, fontSize: '0.85rem' }}>
              {profile?.avatar_url ? <img src={profile.avatar_url} alt="avatar" /> :
                (profile?.full_name?.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U')}
            </div>
            <div className="d-none d-md-block">
              <div style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.2 }}>{firstName}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{profile?.is_premium ? 'Pro' : 'Free Plan'}</div>
            </div>
          </Link>
        </div>

        {/* Content */}
        <div className="dashboard-content">
          {/* Welcome banner */}
          <div className="glass-card-static mb-4" style={{ padding: '1.5rem 2rem', background: 'linear-gradient(135deg,rgba(37,99,235,0.12),rgba(6,182,212,0.08))', borderColor: 'rgba(37,99,235,0.2)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 4 }}>Good morning 👋</div>
              <h2 style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', marginBottom: 4 }}>Welcome back, <span className="gradient-text">{firstName}</span></h2>
              <p style={{ fontSize: '0.88rem', margin: 0 }}>You have 3 pending tasks and 2 new job matches today.</p>
            </div>
            <Link to="/profile" className="btn-primary-custom" style={{ fontSize: '0.88rem', padding: '0.6rem 1.4rem' }}>
              Complete Profile <i className="bi bi-arrow-right" />
            </Link>
          </div>

          {/* Stats */}
          <div className="row g-3 mb-4">
            {STATS.map(({ icon, label, value, change, color, bg }) => (
              <div key={label} className="col-lg-3 col-md-6 col-6">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: bg }}><i className={`bi ${icon}`} style={{ color }} /></div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: 1.2 }}>{value}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--success)', marginTop: 4 }}><i className="bi bi-arrow-up" />{change}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div className="row g-3 mb-4">
            <div className="col-lg-7">
              <div className="chart-container h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Career Score Progress</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Last 7 months</div>
                  </div>
                  <span className="badge-success">+30 pts</span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={SKILL_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} domain={[40, 100]} />
                    <Tooltip content={<CUSTOM_TOOLTIP />} />
                    <Area type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2.5} fill="url(#scoreGradient)" dot={{ fill: '#2563eb', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: '#06b6d4' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="chart-container h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Weekly Interviews</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>This week</div>
                  </div>
                  <span className="badge-info">28 total</span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={INTERVIEW_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CUSTOM_TOOLTIP />} />
                    <Bar dataKey="sessions" fill="url(#barGrad)" radius={[4, 4, 0, 0]}>
                      <defs>
                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                      </defs>
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="row g-3">
            {/* Skills */}
            <div className="col-lg-4">
              <div className="chart-container h-100">
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>Skill Levels</div>
                {SKILLS.map(({ label, pct }) => (
                  <div key={label} className="mb-3">
                    <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.82rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{pct}%</span>
                    </div>
                    <div className="progress-custom">
                      <div className="progress-bar-custom" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Matches */}
            <div className="col-lg-4">
              <div className="chart-container h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Top Job Matches</div>
                  <span className="badge-gradient" style={{ fontSize: '0.68rem' }}>AI Matched</span>
                </div>
                {JOBS.map(({ company, role, match, logo, color, type }) => (
                  <div key={company} className="d-flex align-items-center gap-2 mb-3 p-2" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 10, cursor: 'pointer' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `${color}22`, border: `1px solid ${color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color, fontSize: '0.9rem', flexShrink: 0 }}>{logo}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{company}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{role}</div>
                    </div>
                    <div className="d-flex flex-column align-items-end" style={{ flexShrink: 0 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: match >= 90 ? 'var(--success)' : 'var(--warning)' }}>{match}%</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{type}</div>
                    </div>
                  </div>
                ))}
                <Link to="/dashboard" style={{ fontSize: '0.82rem', color: 'var(--primary-light)', display: 'block', textAlign: 'center', marginTop: '0.5rem' }}>View all matches →</Link>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="col-lg-4">
              <div className="chart-container h-100">
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>Recent Activity</div>
                {ACTIVITIES.map(({ icon, color, bg, text, time }) => (
                  <div key={text} className="d-flex gap-2 mb-3">
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <i className={`bi ${icon}`} style={{ color, fontSize: '0.85rem' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{text}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>{time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Courses */}
          {courses.length > 0 && (
            <div className="mt-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 style={{ margin: 0, fontSize: '1rem' }}>Recommended Courses</h5>
                <span style={{ fontSize: '0.82rem', color: 'var(--primary-light)', cursor: 'pointer' }}>View all →</span>
              </div>
              <div className="row g-3">
                {courses.map(c => (
                  <div key={c.id} className="col-lg-3 col-md-6">
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                      <div className="d-flex align-items-start justify-content-between mb-2">
                        <span className="badge-glass" style={{ fontSize: '0.68rem' }}>{c.category}</span>
                        {c.is_free ? <span className="badge-success" style={{ fontSize: '0.68rem' }}>Free</span> : <span className="badge-info" style={{ fontSize: '0.68rem' }}>₹{c.price}</span>}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem', lineHeight: 1.3 }}>{c.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.instructor_name} · {c.duration_hours}h</div>
                      <div className="d-flex align-items-center gap-1 mt-2">
                        <span style={{ color: '#f59e0b', fontSize: '0.75rem' }}>★</span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{c.rating}</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>({(c.enrolled_count / 1000).toFixed(1)}K)</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
