import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/* ── Hero ─────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="hero-section">
      {/* Background orbs */}
      <div className="orb orb-blue animate-float" style={{ width: 600, height: 600, top: '-200px', left: '-150px', opacity: 0.35 }} />
      <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: '-100px', right: '-100px', opacity: 0.2 }} />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="animate-fade-in-up">
              <div className="hero-badge">
                <i className="bi bi-stars" />
                AI-Powered Career Development Platform
              </div>
              <h1 className="hero-title">
                Navigate Your <span className="gradient-text">Future</span> with AI
              </h1>
              <p className="hero-subtitle">
                CareerPilot AI empowers engineering students with personalized career guidance,
                skill assessment, resume optimization, and interview preparation — all in one platform.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/register" className="btn-primary-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
                  Start for Free <i className="bi bi-arrow-right" />
                </Link>
                <Link to="/features" className="btn-outline-custom" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
                  <i className="bi bi-play-circle" /> See How It Works
                </Link>
              </div>
              <div className="d-flex align-items-center gap-4 mt-4">
                {[{ n: '50K+', l: 'Students' }, { n: '95%', l: 'Placement Rate' }, { n: '500+', l: 'Companies' }].map(({ n, l }) => (
                  <div key={l}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-display)', background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{n}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6 animate-fade-in-up delay-3">
            <HeroDashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroDashboardPreview() {
  return (
    <div className="animate-float" style={{ position: 'relative' }}>
      <div className="glass-card-static" style={{ padding: '1.5rem', borderRadius: 20 }}>
        {/* Top bar */}
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Career Score</div>
          <span className="badge-gradient">AI Analyzed</span>
        </div>

        {/* Score ring (CSS circle) */}
        <div className="d-flex align-items-center gap-4 mb-3">
          <div style={{ position: 'relative', width: 80, height: 80 }}>
            <svg viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="url(#scoreGrad)" strokeWidth="8"
                strokeDasharray={`${0.78 * 2 * Math.PI * 32} ${2 * Math.PI * 32}`}
                strokeLinecap="round" />
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>78</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>/ 100</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 8 }}>Profile Completion</div>
            {[
              { label: 'Technical Skills', pct: 82 },
              { label: 'Soft Skills', pct: 68 },
              { label: 'Resume Score', pct: 91 },
            ].map(({ label, pct }) => (
              <div key={label} className="mb-1">
                <div className="d-flex justify-content-between" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 2 }}>
                  <span>{label}</span><span>{pct}%</span>
                </div>
                <div className="progress-custom" style={{ height: 5, width: 160 }}>
                  <div className="progress-bar-custom" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8 }}>Upcoming</div>
        {[
          { icon: 'bi-camera-video-fill', text: 'Mock Interview — React JS', color: '#2563eb', time: 'Today, 3 PM' },
          { icon: 'bi-file-earmark-check-fill', text: 'Resume Review', color: '#10b981', time: 'Tomorrow, 10 AM' },
        ].map(({ icon, text, color, time }) => (
          <div key={text} className="d-flex align-items-center gap-2 mb-2 p-2" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className={`bi ${icon}`} style={{ color, fontSize: '0.75rem' }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{text}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating badges */}
      <div className="glass-card-static animate-float delay-2" style={{ position: 'absolute', top: -16, right: -20, padding: '0.6rem 1rem', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '1.2rem' }}>🎯</span>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>ATS Score</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--success)' }}>94% Match</div>
        </div>
      </div>
      <div className="glass-card-static animate-float delay-4" style={{ position: 'absolute', bottom: -12, left: -20, padding: '0.6rem 1rem', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '1.2rem' }}>🤖</span>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>AI Interview</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent-light)' }}>Ready to start</div>
        </div>
      </div>
    </div>
  );
}

/* ── Features ─────────────────────────────────────────────── */
const FEATURES = [
  { icon: 'bi-robot', title: 'AI Career Guidance', desc: 'Get personalized career roadmaps based on your academic profile, interests, and industry trends.', color: '#2563eb' },
  { icon: 'bi-file-earmark-person-fill', title: 'ATS Resume Builder', desc: 'Build ATS-optimized resumes with AI suggestions that beat automated screening systems.', color: '#06b6d4' },
  { icon: 'bi-camera-video-fill', title: 'AI Mock Interviews', desc: 'Practice with real-time AI-powered mock interviews with instant performance feedback.', color: '#8b5cf6' },
  { icon: 'bi-graph-up-arrow', title: 'Skill Gap Analysis', desc: 'Identify missing skills and get customized learning paths aligned to your dream job.', color: '#10b981' },
  { icon: 'bi-briefcase-fill', title: 'Job & Internship Matching', desc: 'AI-curated job and internship recommendations matched to your unique profile.', color: '#f59e0b' },
  { icon: 'bi-mortarboard-fill', title: 'College TPO Dashboard', desc: 'Analytics dashboard for placement officers to track student readiness and placement outcomes.', color: '#ef4444' },
];

function FeaturesSection() {
  return (
    <section className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="section-header animate-fade-in-up">
          <div className="badge-gradient mb-3"><i className="bi bi-grid-3x3-gap-fill" /> Platform Features</div>
          <h2>Everything You Need to <span className="gradient-text">Succeed</span></h2>
          <p>One integrated platform replacing five separate tools — from skill building to job placement.</p>
        </div>
        <div className="row g-4">
          {FEATURES.map(({ icon, title, desc, color }, i) => (
            <div key={title} className={`col-lg-4 col-md-6 animate-fade-in-up delay-${(i % 5) + 1}`}>
              <div className="glass-card h-100" style={{ padding: '2rem' }}>
                <div className="feature-icon-wrap" style={{ background: `${color}18`, borderColor: `${color}35` }}>
                  <i className={`bi ${icon}`} style={{ color }} />
                </div>
                <h5 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '1.05rem' }}>{title}</h5>
                <p style={{ fontSize: '0.92rem', margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <Link to="/features" className="btn-outline-custom">View All Features <i className="bi bi-arrow-right" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ── Benefits ─────────────────────────────────────────────── */
function BenefitsSection() {
  const benefits = [
    { icon: 'bi-check2-circle', text: 'Personalized AI career roadmap' },
    { icon: 'bi-check2-circle', text: 'ATS resume scoring & optimization' },
    { icon: 'bi-check2-circle', text: 'Unlimited AI mock interview sessions' },
    { icon: 'bi-check2-circle', text: 'Real-time skill gap identification' },
    { icon: 'bi-check2-circle', text: 'Curated internship & job alerts' },
    { icon: 'bi-check2-circle', text: 'Industry mentor connections' },
    { icon: 'bi-check2-circle', text: 'Placement progress tracking' },
    { icon: 'bi-check2-circle', text: 'TPO analytics dashboard' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="badge-gradient mb-3"><i className="bi bi-lightning-charge-fill" /> Why CareerPilot AI</div>
            <h2 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', marginBottom: '1.25rem' }}>
              Built for <span className="gradient-text">Engineering Students</span>, by Experts
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
              We combine cutting-edge AI with deep career expertise to give every engineering student the guidance that was previously available only to a privileged few.
            </p>
            <div className="row g-2">
              {benefits.map(({ icon, text }) => (
                <div key={text} className="col-md-6">
                  <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <i className={`bi ${icon}`} style={{ color: 'var(--success)', fontSize: '1rem', flexShrink: 0 }} />
                    {text}
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex gap-3 mt-4">
              <Link to="/register" className="btn-primary-custom">Start Free <i className="bi bi-arrow-right" /></Link>
              <Link to="/about" className="btn-outline-custom">Learn More</Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="glass-card-static" style={{ padding: '2rem', borderRadius: 20 }}>
              <div style={{ marginBottom: '1.5rem', fontWeight: 700, fontSize: '1rem' }}>Student Journey</div>
              {[
                { step: 1, title: 'Create Your Profile', desc: 'Add your academic background, skills, and career goals.', icon: 'bi-person-plus-fill', color: '#2563eb' },
                { step: 2, title: 'AI Analysis', desc: 'Our AI analyzes your profile and identifies skill gaps.', icon: 'bi-cpu-fill', color: '#8b5cf6' },
                { step: 3, title: 'Follow Your Roadmap', desc: 'Get a personalized learning path and career plan.', icon: 'bi-map-fill', color: '#06b6d4' },
                { step: 4, title: 'Land Your Dream Job', desc: 'Apply to matched opportunities with an optimized resume.', icon: 'bi-trophy-fill', color: '#10b981' },
              ].map(({ step, title, desc, icon, color }, idx, arr) => (
                <div key={step} className="d-flex gap-3" style={{ marginBottom: idx < arr.length - 1 ? '1.25rem' : 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: `${color}22`, border: `1px solid ${color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <i className={`bi ${icon}`} style={{ color, fontSize: '1rem' }} />
                    </div>
                    {idx < arr.length - 1 && <div style={{ width: 1, flex: 1, background: 'var(--glass-border)', margin: '4px 0' }} />}
                  </div>
                  <div style={{ paddingBottom: idx < arr.length - 1 ? '1rem' : 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>{title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Statistics ───────────────────────────────────────────── */
const STATS = [
  { value: '50,000+', label: 'Students Enrolled', icon: 'bi-people-fill', color: '#2563eb' },
  { value: '95%', label: 'Placement Rate', icon: 'bi-graph-up-arrow', color: '#10b981' },
  { value: '500+', label: 'Partner Companies', icon: 'bi-building-fill', color: '#06b6d4' },
  { value: '200+', label: 'Colleges & Universities', icon: 'bi-bank2', color: '#8b5cf6' },
  { value: '1M+', label: 'AI Interviews Conducted', icon: 'bi-camera-video-fill', color: '#f59e0b' },
  { value: '4.9★', label: 'Average Rating', icon: 'bi-star-fill', color: '#ef4444' },
];

function StatisticsSection() {
  return (
    <section className="section-sm" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div className="row g-4 text-center">
          {STATS.map(({ value, label, icon, color }) => (
            <div key={label} className="col-lg-2 col-md-4 col-6">
              <div className="d-flex flex-column align-items-center gap-2">
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`bi ${icon}`} style={{ color, fontSize: '1.25rem' }} />
                </div>
                <div className="stat-number" style={{ fontSize: 'clamp(1.4rem,2.5vw,1.9rem)' }}>{value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ─────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    name: 'Priya Sharma', role: 'Software Engineer at Google', uni: 'IIT Delhi',
    avatar: 'PS', rating: 5,
    text: 'CareerPilot AI completely transformed my job search. The AI resume optimizer got my ATS score from 45% to 96%, and I landed my dream job at Google within 3 months!'
  },
  {
    name: 'Rahul Verma', role: 'Data Scientist at Microsoft', uni: 'NIT Trichy',
    avatar: 'RV', rating: 5,
    text: 'The mock interview feature is incredible. I practiced with the AI for 2 weeks and cracked all 4 rounds at Microsoft. The feedback was detailed and actionable.'
  },
  {
    name: 'Ananya Gupta', role: 'ML Engineer at Amazon', uni: 'BITS Pilani',
    avatar: 'AG', rating: 5,
    text: 'The skill gap analysis showed me exactly what I was missing for ML roles. The personalized learning path helped me learn the right things at the right time.'
  },
  {
    name: 'Vikram Singh', role: 'Backend Engineer at Flipkart', uni: 'VIT Vellore',
    avatar: 'VS', rating: 5,
    text: 'As a tier-2 college student, I felt at a disadvantage. CareerPilot AI leveled the playing field. The job matching algorithm found roles I never knew existed!'
  },
  {
    name: 'Sneha Patel', role: 'Product Manager at Zomato', uni: 'DAIICT Gandhinagar',
    avatar: 'SP', rating: 5,
    text: 'I switched from ECE to product management using CareerPilot AI. The career transition roadmap was incredibly detailed and the mentors helped me navigate every step.'
  },
  {
    name: 'Aditya Kumar', role: 'Founder & CTO', uni: 'IIIT Hyderabad',
    avatar: 'AK', rating: 5,
    text: 'Used CareerPilot AI to build my portfolio and network. The project recommendations and GitHub profile analysis helped me stand out to early-stage startup founders.'
  },
];

function TestimonialsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header animate-fade-in-up">
          <div className="badge-gradient mb-3"><i className="bi bi-chat-quote-fill" /> Student Stories</div>
          <h2>Real Students, <span className="gradient-text">Real Results</span></h2>
          <p>Join thousands of engineering students who have transformed their careers with CareerPilot AI.</p>
        </div>
        <div className="row g-4">
          {TESTIMONIALS.map(({ name, role, uni, avatar, rating, text }, i) => (
            <div key={name} className={`col-lg-4 col-md-6 animate-fade-in-up delay-${(i % 4) + 1}`}>
              <div className="testimonial-card h-100">
                <div className="stars mb-3">{'★'.repeat(rating)}</div>
                <p style={{ fontSize: '0.93rem', lineHeight: 1.7, marginBottom: '1.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                  "{text}"
                </p>
                <div className="d-flex align-items-center gap-2 mt-auto">
                  <div className="avatar" style={{ background: 'var(--gradient-main)', fontSize: '0.8rem' }}>{avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{role} · {uni}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────── */
const FAQS = [
  { q: 'Is CareerPilot AI free to use?', a: 'Yes! We offer a generous free plan with core features including resume building, skill assessment, and limited mock interviews. Premium plans unlock unlimited AI interviews, full job matching, and advanced analytics.' },
  { q: 'How does the AI resume optimizer work?', a: 'Our AI analyzes your resume against the ATS systems used by 90% of Fortune 500 companies. It checks keyword density, formatting, section completeness, and provides a score with specific improvement recommendations.' },
  { q: 'Can I practice interviews for any role or company?', a: 'Absolutely! You can select from 500+ job roles across Software Engineering, Data Science, Product Management, Consulting, and more. You can also enter any company name for a company-specific interview simulation.' },
  { q: 'How does the job matching work?', a: 'Our AI builds a multi-dimensional profile of your skills, interests, academic background, and career goals. It then matches this against live job openings from 500+ companies to surface the best-fit opportunities in real time.' },
  { q: 'Is CareerPilot AI available for colleges and universities?', a: "Yes, we offer institutional licenses for Training & Placement Officers. The TPO dashboard includes cohort analytics, placement readiness scores, company-wise shortlisting, and reporting tools. Contact our sales team for pricing." },
  { q: 'How is student data kept private and secure?', a: 'We follow industry-best security practices including data encryption at rest and in transit, GDPR compliance, and role-based data access. Your profile is only shared with recruiters if you explicitly opt in.' },
];

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="section-header animate-fade-in-up">
          <div className="badge-gradient mb-3"><i className="bi bi-question-circle-fill" /> FAQ</div>
          <h2>Frequently Asked <span className="gradient-text">Questions</span></h2>
          <p>Everything you need to know about CareerPilot AI.</p>
        </div>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="faq-item">
              <div className="faq-question" onClick={() => setOpen(open === i ? null : i)} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && setOpen(open === i ? null : i)}>
                <span>{q}</span>
                <i className={`bi bi-chevron-down faq-chevron ${open === i ? 'open' : ''}`} />
              </div>
              <div className={`faq-answer ${open === i ? 'open' : ''}`}>{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div className="glass-card" style={{ padding: 'clamp(3rem,6vw,5rem) clamp(2rem,5vw,4rem)', textAlign: 'center', position: 'relative', overflow: 'hidden', borderRadius: 24 }}>
          <div className="orb orb-blue" style={{ width: 400, height: 400, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.15 }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="badge-gradient mb-4"><i className="bi bi-rocket-takeoff-fill" /> Get Started Today</div>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1.25rem' }}>
              Ready to <span className="gradient-text">Launch</span> Your Career?
            </h2>
            <p style={{ maxWidth: 540, margin: '0 auto 2.5rem', fontSize: '1.05rem' }}>
              Join 50,000+ engineering students who are using AI to get ahead. Start free — no credit card required.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/register" className="btn-primary-custom" style={{ fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}>
                Create Free Account <i className="bi bi-arrow-right" />
              </Link>
              <Link to="/contact" className="btn-outline-custom" style={{ fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}>
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Main ─────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <StatisticsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}
