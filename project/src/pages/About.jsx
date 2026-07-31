import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const TEAM = [
  { name: 'Dr. Anil Mehta', role: 'CEO & Co-Founder', desc: 'IIT Bombay alumnus. Former VP Engineering at Infosys with 20 years in EdTech and AI.', initials: 'AM', color: '#2563eb' },
  { name: 'Kavita Reddy', role: 'CTO & Co-Founder', desc: 'PhD in Machine Learning from Stanford. Built AI systems used by 10M+ users globally.', initials: 'KR', color: '#06b6d4' },
  { name: 'Suresh Iyer', role: 'CPO', desc: 'Previously led product at LinkedIn India. 15 years of experience in career technology.', initials: 'SI', color: '#8b5cf6' },
  { name: 'Priti Nair', role: 'Head of AI Research', desc: 'NLP researcher with publications at ACL and EMNLP. Expert in conversational AI.', initials: 'PN', color: '#10b981' },
];

const VALUES = [
  { icon: 'bi-person-heart', title: 'Student First', desc: 'Every decision we make starts with one question: does this improve student outcomes?', color: '#2563eb' },
  { icon: 'bi-cpu-fill', title: 'Innovation', desc: 'We continuously push the boundaries of AI to build tools that were not possible before.', color: '#8b5cf6' },
  { icon: 'bi-shield-check-fill', title: 'Integrity', desc: 'Transparent, honest, and ethical in everything we do — especially how we handle your data.', color: '#06b6d4' },
  { icon: 'bi-gem', title: 'Excellence', desc: 'We hold ourselves to the highest standard in product quality, AI accuracy, and user experience.', color: '#f59e0b' },
  { icon: 'bi-globe2', title: 'Accessibility', desc: 'World-class career guidance should be available to every student regardless of college or background.', color: '#10b981' },
  { icon: 'bi-arrows-expand', title: 'Continuous Learning', desc: 'We model what we preach — our team constantly learns, iterates, and grows.', color: '#ef4444' },
];

export default function About() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '5rem' }}>
        {/* Hero */}
        <section className="section" style={{ background: 'var(--gradient-hero)', position: 'relative', overflow: 'hidden' }}>
          <div className="orb orb-blue" style={{ width: 500, height: 500, top: '-200px', right: '-100px', opacity: 0.2 }} />
          <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="row justify-content-center text-center">
              <div className="col-lg-8 animate-fade-in-up">
                <div className="badge-gradient mb-4"><i className="bi bi-info-circle-fill" /> Our Story</div>
                <h1 style={{ fontSize: 'clamp(2.2rem,4.5vw,3.5rem)', marginBottom: '1.5rem' }}>
                  We're on a Mission to <span className="gradient-text">Bridge the Gap</span> Between Education and Employment
                </h1>
                <p style={{ fontSize: '1.1rem', maxWidth: 640, margin: '0 auto 2rem' }}>
                  Founded in 2023, CareerPilot AI was born from the frustration of watching talented engineering students struggle to convert their potential into career opportunities despite having the skills to succeed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="glass-card h-100" style={{ padding: '2.5rem' }}>
                  <div style={{ width: 56, height: 56, background: 'rgba(37,99,235,0.15)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <i className="bi bi-bullseye" style={{ color: 'var(--primary-light)', fontSize: '1.6rem' }} />
                  </div>
                  <h3 style={{ marginBottom: '1rem' }}>Our Mission</h3>
                  <p>To empower engineering students with an AI-driven career development platform that provides personalized guidance, skill enhancement, resume optimization, interview preparation, internship opportunities, and placement support, enabling every student to become industry-ready and achieve long-term career success.</p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="glass-card h-100" style={{ padding: '2.5rem' }}>
                  <div style={{ width: 56, height: 56, background: 'rgba(6,182,212,0.15)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <i className="bi bi-eye-fill" style={{ color: 'var(--accent-light)', fontSize: '1.6rem' }} />
                  </div>
                  <h3 style={{ marginBottom: '1rem' }}>Our Vision</h3>
                  <p>To become the world's most trusted AI-powered career ecosystem that bridges the gap between education and employment by helping millions of students transform their potential into successful careers.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem → Solution */}
        <section className="section">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="badge-gradient mb-3" style={{ background: 'rgba(239,68,68,0.15)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.25)' }}>
                  <i className="bi bi-exclamation-triangle-fill" style={{ color: '#ef4444' }} /> The Problem
                </div>
                <h2 style={{ marginBottom: '1.25rem' }}>Engineering Students Deserve Better Career Support</h2>
                <p>Engineering students often graduate with strong academic knowledge but lack practical skills and career guidance. The existing ecosystem is fragmented:</p>
                <div className="d-flex flex-column gap-2 mt-3">
                  {['Resume builders on one platform', 'Coding practice on another', 'Aptitude prep on a third', 'Job boards somewhere else', 'Mentors yet another place'].map(item => (
                    <div key={item} className="d-flex align-items-center gap-2" style={{ fontSize: '0.92rem' }}>
                      <i className="bi bi-x-circle-fill" style={{ color: 'var(--error)', flexShrink: 0 }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="badge-gradient mb-3"><i className="bi bi-lightbulb-fill" /> Our Solution</div>
                <h2 style={{ marginBottom: '1.25rem' }}>One Intelligent Ecosystem for Your Entire Career Journey</h2>
                <p>CareerPilot AI consolidates everything into a single AI-powered platform that grows with you from your first semester to your first job — and beyond.</p>
                <div className="d-flex flex-column gap-2 mt-3">
                  {['Unified AI career dashboard', 'Skill gap analysis with learning paths', 'ATS-optimized resume builder', 'AI-powered mock interviews', 'Curated job & internship matching', 'College TPO analytics portal'].map(item => (
                    <div key={item} className="d-flex align-items-center gap-2" style={{ fontSize: '0.92rem' }}>
                      <i className="bi bi-check-circle-fill" style={{ color: 'var(--success)', flexShrink: 0 }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="section-header">
              <div className="badge-gradient mb-3"><i className="bi bi-heart-fill" /> Our Values</div>
              <h2>What We <span className="gradient-text">Stand For</span></h2>
              <p>The principles that guide every feature we build and every decision we make.</p>
            </div>
            <div className="row g-4">
              {VALUES.map(({ icon, title, desc, color }) => (
                <div key={title} className="col-lg-4 col-md-6">
                  <div className="glass-card" style={{ padding: '1.75rem' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                      <i className={`bi ${icon}`} style={{ color, fontSize: '1.3rem' }} />
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '0.6rem' }}>{title}</h5>
                    <p style={{ fontSize: '0.9rem', margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="badge-gradient mb-3"><i className="bi bi-people-fill" /> Our Team</div>
              <h2>The People Behind <span className="gradient-text">CareerPilot AI</span></h2>
              <p>A diverse team of educators, engineers, and career professionals united by one mission.</p>
            </div>
            <div className="row g-4 justify-content-center">
              {TEAM.map(({ name, role, desc, initials, color }) => (
                <div key={name} className="col-lg-3 col-md-6">
                  <div className="glass-card text-center" style={{ padding: '2rem 1.5rem' }}>
                    <div className="avatar avatar-lg mx-auto mb-3" style={{ background: `linear-gradient(135deg,${color},${color}88)` }}>{initials}</div>
                    <h5 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{name}</h5>
                    <div style={{ fontSize: '0.82rem', color: 'var(--primary-light)', fontWeight: 600, marginBottom: '0.75rem' }}>{role}</div>
                    <p style={{ fontSize: '0.87rem', margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-sm" style={{ background: 'var(--bg-surface)' }}>
          <div className="container text-center">
            <h2 style={{ marginBottom: '1rem' }}>Join the <span className="gradient-text">Movement</span></h2>
            <p style={{ maxWidth: 500, margin: '0 auto 2rem' }}>Be part of the generation of engineers who are shaping the future of career development.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/register" className="btn-primary-custom">Get Started Free <i className="bi bi-arrow-right" /></Link>
              <Link to="/contact" className="btn-outline-custom">Partner with Us</Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
