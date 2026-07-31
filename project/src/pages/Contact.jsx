import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Alert from '../components/ui/Alert';

const CONTACT_INFO = [
  { icon: 'bi-envelope-fill', label: 'Email Us', value: 'hello@careerpilot.ai', color: '#2563eb' },
  { icon: 'bi-telephone-fill', label: 'Call Us', value: '+91 98765 43210', color: '#06b6d4' },
  { icon: 'bi-geo-alt-fill', label: 'Office', value: 'Bengaluru, Karnataka, India', color: '#8b5cf6' },
  { icon: 'bi-clock-fill', label: 'Support Hours', value: 'Mon–Fri, 9 AM – 6 PM IST', color: '#10b981' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', category: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields.' });
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1200));
    setStatus({ type: 'success', msg: "Thanks for reaching out! We'll get back to you within 24 hours." });
    setForm({ name: '', email: '', subject: '', category: '', message: '' });
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '5rem' }}>
        {/* Hero */}
        <section className="section" style={{ background: 'var(--gradient-hero)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div className="orb orb-cyan" style={{ width: 400, height: 400, top: '-100px', right: '-50px', opacity: 0.15 }} />
          <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="badge-gradient mb-4 animate-fade-in-up"><i className="bi bi-chat-dots-fill" /> Get In Touch</div>
            <h1 className="animate-fade-in-up delay-1" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>
              We're Here to <span className="gradient-text">Help You</span>
            </h1>
            <p className="animate-fade-in-up delay-2" style={{ fontSize: '1.05rem', maxWidth: 520, margin: '0 auto' }}>
              Whether you're a student, college, or recruiter — our team is ready to answer your questions.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="row g-5">
              {/* Left */}
              <div className="col-lg-4">
                <h3 style={{ marginBottom: '1.25rem' }}>Contact <span className="gradient-text">Information</span></h3>
                <div className="d-flex flex-column gap-3 mb-4">
                  {CONTACT_INFO.map(({ icon, label, value, color }) => (
                    <div key={label} className="glass-card d-flex gap-3 align-items-center" style={{ padding: '1.25rem' }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <i className={`bi ${icon}`} style={{ color, fontSize: '1.1rem' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass-card-static" style={{ padding: '1.5rem', borderRadius: 16 }}>
                  <h6 style={{ fontWeight: 700, marginBottom: '1rem' }}>Follow Us</h6>
                  <div className="d-flex gap-2">
                    {[
                      { icon: 'bi-twitter-x', label: 'Twitter', href: '#' },
                      { icon: 'bi-linkedin', label: 'LinkedIn', href: '#' },
                      { icon: 'bi-instagram', label: 'Instagram', href: '#' },
                      { icon: 'bi-youtube', label: 'YouTube', href: '#' },
                    ].map(({ icon, label, href }) => (
                      <a key={label} href={href} title={label}
                        className="btn-ghost"
                        style={{ width: 40, height: 40, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, border: '1px solid var(--glass-border)' }}>
                        <i className={`bi ${icon}`} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — Form */}
              <div className="col-lg-8">
                <div className="glass-card-static" style={{ padding: '2.5rem', borderRadius: 20 }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>Send Us a Message</h3>
                  <p style={{ marginBottom: '2rem', fontSize: '0.92rem' }}>We typically respond within 24 hours on business days.</p>

                  {status && <div className="mb-3"><Alert type={status.type} message={status.msg} onClose={() => setStatus(null)} /></div>}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="input-label">Full Name *</label>
                        <input name="name" value={form.name} onChange={handleChange} className="form-control-custom" placeholder="Your full name" required />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Email Address *</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control-custom" placeholder="you@example.com" required />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Subject</label>
                        <input name="subject" value={form.subject} onChange={handleChange} className="form-control-custom" placeholder="Brief subject" />
                      </div>
                      <div className="col-md-6">
                        <label className="input-label">Category</label>
                        <select name="category" value={form.category} onChange={handleChange} className="form-select-custom">
                          <option value="">Select a category</option>
                          <option>General Inquiry</option>
                          <option>Technical Support</option>
                          <option>Billing & Payments</option>
                          <option>College / TPO Partnership</option>
                          <option>Recruiter / HR</option>
                          <option>Press & Media</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="input-label">Message *</label>
                        <textarea name="message" value={form.message} onChange={handleChange} className="form-control-custom" rows={5} placeholder="Tell us how we can help you..." required style={{ resize: 'vertical' }} />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-primary-custom" disabled={loading} style={{ fontSize: '1rem', padding: '0.75rem 2.5rem' }}>
                          {loading ? <><span className="spinner-border spinner-border-sm me-2" />Sending...</> : <><i className="bi bi-send-fill me-2" />Send Message</>}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="section">
          <div className="container">
            <div className="text-center mb-4">
              <h3>Reach the <span className="gradient-text">Right Team</span></h3>
              <p style={{ marginTop: '0.5rem' }}>Choose the right channel based on your need.</p>
            </div>
            <div className="row g-3 justify-content-center">
              {[
                { icon: 'bi-person-fill', title: 'Students', desc: 'Career guidance, account help, feature questions.', email: 'students@careerpilot.ai', color: '#2563eb' },
                { icon: 'bi-building-fill', title: 'Colleges & TPOs', desc: 'Institutional licensing, dashboard setup, onboarding.', email: 'colleges@careerpilot.ai', color: '#8b5cf6' },
                { icon: 'bi-briefcase-fill', title: 'Recruiters & HR', desc: 'Access the candidate pool, post jobs, schedule drives.', email: 'recruiters@careerpilot.ai', color: '#10b981' },
                { icon: 'bi-newspaper', title: 'Press & Media', desc: 'Interviews, press releases, and media partnerships.', email: 'press@careerpilot.ai', color: '#f59e0b' },
              ].map(({ icon, title, desc, email, color }) => (
                <div key={title} className="col-lg-3 col-md-6">
                  <div className="glass-card text-center" style={{ padding: '1.75rem' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}18`, border: `1px solid ${color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                      <i className={`bi ${icon}`} style={{ color, fontSize: '1.3rem' }} />
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '1rem' }}>{title}</h5>
                    <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>{desc}</p>
                    <a href={`mailto:${email}`} style={{ fontSize: '0.82rem', color: 'var(--primary-light)' }}>{email}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
