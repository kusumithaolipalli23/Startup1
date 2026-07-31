import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const FEATURES_DETAIL = [
  {
    icon: 'bi-robot', color: '#2563eb',
    title: 'AI Career Guidance',
    tagline: 'Personalized roadmaps, powered by intelligence',
    desc: 'Our AI analyzes your academic background, skills, interests, and market trends to build a unique career roadmap for you. Get weekly AI-generated action items, career milestone tracking, and real-time adjustments as job market conditions change.',
    points: ['Personalized career roadmap', 'Weekly AI-generated action items', 'Market trend analysis', 'Career milestone tracking', 'Role suitability scoring'],
  },
  {
    icon: 'bi-file-earmark-person-fill', color: '#06b6d4',
    title: 'ATS Resume Builder',
    tagline: 'Resumes that beat the bots and impress humans',
    desc: 'Build a professional, ATS-optimized resume using our intelligent builder. Our AI scans your resume against real ATS systems used by Fortune 500 companies and provides keyword optimization, formatting recommendations, and a readability score.',
    points: ['ATS compatibility scoring', 'Keyword optimization engine', '50+ professional templates', 'AI content suggestions', 'One-click PDF export'],
  },
  {
    icon: 'bi-camera-video-fill', color: '#8b5cf6',
    title: 'AI Mock Interviews',
    tagline: 'Practice until perfect, with AI as your coach',
    desc: 'Simulate real interviews with our AI interviewer across 500+ job roles. Get instant feedback on your answers, communication style, confidence level, and technical accuracy. Review recordings and AI-generated improvement reports.',
    points: ['500+ role-specific interviews', 'Real-time answer evaluation', 'Communication & tone analysis', 'Coding challenge integration', 'Detailed performance reports'],
  },
  {
    icon: 'bi-graph-up-arrow', color: '#10b981',
    title: 'Skill Gap Analysis',
    tagline: 'Know exactly what to learn, and why',
    desc: 'Our AI compares your current skillset against role requirements for your target job. Get a precise gap analysis report and a customized learning path with curated courses, projects, and certifications to close those gaps fast.',
    points: ['Industry-aligned skill benchmarking', 'Curated learning paths', 'Course & certification recommendations', 'Skill progress tracking', 'Project-based learning suggestions'],
  },
  {
    icon: 'bi-briefcase-fill', color: '#f59e0b',
    title: 'Job & Internship Matching',
    tagline: 'Opportunities that truly match your potential',
    desc: 'Our AI continuously scans job boards, company career pages, and our recruiter network to surface personalized job and internship recommendations. Apply directly through the platform with your AI-optimized profile.',
    points: ['Real-time job feed from 500+ companies', 'AI match score for every listing', 'One-click apply with auto-fill', 'Application tracker', 'Recruiter direct messaging'],
  },
  {
    icon: 'bi-mortarboard-fill', color: '#ef4444',
    title: 'College TPO Dashboard',
    tagline: 'Analytics that empower placement officers',
    desc: 'A dedicated dashboard for Training & Placement Officers to monitor student readiness, track placement outcomes, manage company visits, and generate reports for college leadership and accreditation bodies.',
    points: ['Cohort placement readiness scores', 'Company-wise shortlisting analytics', 'Interview round tracking', 'Exportable placement reports', 'Student progress monitoring'],
  },
];

export default function Features() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '5rem' }}>
        {/* Hero */}
        <section className="section" style={{ background: 'var(--gradient-hero)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div className="orb orb-blue" style={{ width: 600, height: 600, top: '-200px', left: '50%', transform: 'translateX(-50%)', opacity: 0.15 }} />
          <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="badge-gradient mb-4 animate-fade-in-up"><i className="bi bi-stars" /> Platform Features</div>
            <h1 className="animate-fade-in-up delay-1" style={{ fontSize: 'clamp(2.2rem,4vw,3.2rem)', marginBottom: '1.25rem' }}>
              Every Tool You Need to <span className="gradient-text">Get Hired</span>
            </h1>
            <p className="animate-fade-in-up delay-2" style={{ fontSize: '1.1rem', maxWidth: 600, margin: '0 auto 2.5rem' }}>
              Six powerful AI-driven tools, one seamless platform. No more switching between apps.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3 animate-fade-in-up delay-3">
              <Link to="/register" className="btn-primary-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
                Try All Features Free <i className="bi bi-arrow-right" />
              </Link>
              <Link to="/pricing" className="btn-outline-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>View Pricing</Link>
            </div>
          </div>
        </section>

        {/* Feature Details */}
        {FEATURES_DETAIL.map(({ icon, color, title, tagline, desc, points }, i) => (
          <section key={title} className="section" style={{ background: i % 2 === 0 ? 'var(--bg-base)' : 'var(--bg-surface)' }}>
            <div className="container">
              <div className={`row align-items-center g-5 ${i % 2 !== 0 ? 'flex-row-reverse' : ''}`}>
                <div className="col-lg-6 animate-fade-in-up">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}22`, border: `1px solid ${color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={`bi ${icon}`} style={{ color, fontSize: '1.1rem' }} />
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Feature {i + 1} of {FEATURES_DETAIL.length}</span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.7rem,3vw,2.3rem)', marginBottom: '0.5rem' }}>{title}</h2>
                  <div style={{ color, fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>{tagline}</div>
                  <p style={{ fontSize: '1rem', marginBottom: '1.75rem', lineHeight: 1.75 }}>{desc}</p>
                  <div className="d-flex flex-column gap-2">
                    {points.map(pt => (
                      <div key={pt} className="d-flex align-items-center gap-2" style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                        <i className="bi bi-check-circle-fill" style={{ color: 'var(--success)', flexShrink: 0 }} />
                        {pt}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-lg-6 animate-fade-in-up delay-2">
                  {/* Visual feature card */}
                  <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 20, border: `1px solid ${color}22` }}>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className={`bi ${icon}`} style={{ color, fontSize: '1.4rem' }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{title}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>AI-Powered</div>
                      </div>
                      <span className="badge-gradient ms-auto" style={{ fontSize: '0.7rem' }}>Active</span>
                    </div>
                    <div className="divider mb-3" />
                    {points.map((pt, j) => (
                      <div key={pt} className="d-flex align-items-center gap-2 p-2 mb-1" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 8, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0, opacity: 0.7 }} />
                        {pt}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="section-sm" style={{ background: 'var(--bg-surface)' }}>
          <div className="container text-center">
            <h2 style={{ marginBottom: '1rem' }}>Ready to Use All <span className="gradient-text">These Features</span>?</h2>
            <p style={{ maxWidth: 500, margin: '0 auto 2rem' }}>Start free today. Upgrade anytime as your career grows.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/register" className="btn-primary-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>Get Started Free <i className="bi bi-arrow-right" /></Link>
              <Link to="/pricing" className="btn-outline-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>View Plans</Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
