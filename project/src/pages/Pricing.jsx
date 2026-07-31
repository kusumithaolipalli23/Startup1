import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const PLANS = [
  {
    name: 'Free', price: { monthly: 0, annual: 0 }, tag: 'Get Started',
    desc: 'Perfect for students just beginning their career journey.',
    color: '#64748b', featured: false,
    features: [
      { label: 'Basic resume builder (3 templates)', included: true },
      { label: 'Career profile setup', included: true },
      { label: '5 AI mock interviews/month', included: true },
      { label: 'Basic skill assessment', included: true },
      { label: '10 job recommendations/day', included: true },
      { label: 'Community forums access', included: true },
      { label: 'ATS resume scoring', included: false },
      { label: 'Unlimited AI interviews', included: false },
      { label: 'Personalized learning paths', included: false },
      { label: 'Direct recruiter messaging', included: false },
    ],
  },
  {
    name: 'Pro', price: { monthly: 499, annual: 399 }, tag: 'Most Popular',
    desc: 'For serious students actively targeting top placements.',
    color: '#2563eb', featured: true,
    features: [
      { label: 'Resume builder (50+ templates)', included: true },
      { label: 'Full career profile + portfolio', included: true },
      { label: 'Unlimited AI mock interviews', included: true },
      { label: 'Advanced skill gap analysis', included: true },
      { label: 'Unlimited job recommendations', included: true },
      { label: 'Personalized learning paths', included: true },
      { label: 'ATS scoring & optimization', included: true },
      { label: '1:1 AI career coaching sessions', included: true },
      { label: 'Direct recruiter messaging', included: false },
      { label: 'Priority placement support', included: false },
    ],
  },
  {
    name: 'Premium', price: { monthly: 999, annual: 799 }, tag: 'Best Value',
    desc: 'Everything in Pro, plus elite placement assistance.',
    color: '#06b6d4', featured: false,
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'Direct recruiter messaging', included: true },
      { label: 'Priority placement support', included: true },
      { label: 'Human mentor sessions (4/month)', included: true },
      { label: 'Company-specific interview prep', included: true },
      { label: 'Salary negotiation coaching', included: true },
      { label: 'LinkedIn profile optimization', included: true },
      { label: 'Early access to referrals', included: true },
      { label: 'Placement guarantee support', included: true },
      { label: 'Dedicated success manager', included: true },
    ],
  },
];

const ENTERPRISE_FEATURES = [
  'Unlimited student seats', 'TPO analytics dashboard', 'Batch placement tracking',
  'Company drive management', 'Custom reporting & exports', 'Dedicated account manager',
  'White-label branding options', 'API integration support',
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '5rem' }}>
        {/* Hero */}
        <section className="section" style={{ background: 'var(--gradient-hero)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div className="orb orb-blue" style={{ width: 500, height: 500, top: '-150px', left: '50%', transform: 'translateX(-50%)', opacity: 0.15 }} />
          <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="badge-gradient mb-4 animate-fade-in-up"><i className="bi bi-tag-fill" /> Pricing Plans</div>
            <h1 className="animate-fade-in-up delay-1" style={{ fontSize: 'clamp(2.2rem,4vw,3.2rem)', marginBottom: '1rem' }}>
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h1>
            <p className="animate-fade-in-up delay-2" style={{ fontSize: '1.1rem', maxWidth: 560, margin: '0 auto 2.5rem' }}>
              No hidden fees. Start free, upgrade when you're ready.
            </p>
            {/* Toggle */}
            <div className="d-inline-flex align-items-center gap-3 animate-fade-in-up delay-3" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 99, padding: '0.5rem 1rem' }}>
              <span style={{ fontSize: '0.9rem', color: !annual ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: !annual ? 600 : 400 }}>Monthly</span>
              <div
                onClick={() => setAnnual(!annual)}
                role="switch"
                aria-checked={annual}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setAnnual(!annual)}
                style={{ width: 44, height: 24, borderRadius: 12, background: annual ? 'var(--gradient-main)' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: 'background 0.3s' }}
              >
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: annual ? 23 : 3, transition: 'left 0.3s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
              </div>
              <span style={{ fontSize: '0.9rem', color: annual ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: annual ? 600 : 400 }}>
                Annual <span className="badge-gradient ms-1" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>Save 20%</span>
              </span>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="row g-4 justify-content-center">
              {PLANS.map(({ name, price, tag, desc, color, featured, features }) => (
                <div key={name} className="col-lg-4 col-md-6 animate-fade-in-up">
                  <div className={`pricing-card h-100 ${featured ? 'featured' : ''}`}>
                    {featured && (
                      <div className="text-center mb-3">
                        <span className="badge-gradient"><i className="bi bi-fire" /> {tag}</span>
                      </div>
                    )}
                    {!featured && <div style={{ height: 32 }} />}
                    <div style={{ marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>{name}</div>
                    <div className="d-flex align-items-end gap-1 mb-1">
                      <span className="pricing-price">₹{annual ? price.annual : price.monthly}</span>
                      {price.monthly > 0 && <span style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>/mo</span>}
                    </div>
                    {price.monthly === 0 && <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Forever free</div>}
                    {annual && price.monthly > 0 && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--success)', marginBottom: '0.5rem' }}>Save ₹{(price.monthly - price.annual) * 12}/year</div>
                    )}
                    <p style={{ fontSize: '0.88rem', marginBottom: '1.5rem', minHeight: '2.5rem' }}>{desc}</p>
                    <div className="divider mb-3" />
                    <div className="d-flex flex-column gap-2 mb-2" style={{ flex: 1 }}>
                      {features.map(({ label, included }) => (
                        <div key={label} className="d-flex align-items-start gap-2" style={{ fontSize: '0.88rem', color: included ? 'var(--text-secondary)' : 'var(--text-muted)', opacity: included ? 1 : 0.45 }}>
                          <i className={`bi ${included ? 'bi-check-circle-fill' : 'bi-x-circle'}`} style={{ color: included ? 'var(--success)' : 'var(--text-muted)', flexShrink: 0, marginTop: 2 }} />
                          {label}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Link
                        to="/register"
                        className={featured ? 'btn-primary-custom w-full text-center' : 'btn-outline-custom w-full text-center'}
                        style={{ display: 'block', textAlign: 'center' }}
                      >
                        {price.monthly === 0 ? 'Start for Free' : `Get ${name}`} <i className="bi bi-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise */}
        <section className="section">
          <div className="container">
            <div className="glass-card" style={{ padding: 'clamp(2rem,4vw,3.5rem)', borderRadius: 24 }}>
              <div className="row align-items-center g-4">
                <div className="col-lg-7">
                  <div className="badge-gradient mb-3"><i className="bi bi-building-fill" /> For Colleges & Enterprises</div>
                  <h2 style={{ marginBottom: '1rem' }}>Custom <span className="gradient-text">Institutional</span> Plans</h2>
                  <p style={{ fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                    Power your entire campus placement process with CareerPilot AI's TPO suite. Custom pricing based on student strength.
                  </p>
                  <div className="row g-2">
                    {ENTERPRISE_FEATURES.map(f => (
                      <div key={f} className="col-md-6">
                        <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                          <i className="bi bi-check-circle-fill" style={{ color: 'var(--success)', flexShrink: 0 }} />
                          {f}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-lg-5 text-lg-end">
                  <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Starting at ₹50 per student per year. Volume discounts available.</p>
                  <div className="d-flex flex-wrap gap-3 justify-content-lg-end">
                    <Link to="/contact" className="btn-primary-custom">Contact Sales <i className="bi bi-arrow-right" /></Link>
                    <a href="mailto:enterprise@careerpilot.ai" className="btn-outline-custom">Request Demo</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ mini */}
        <section className="section-sm" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="text-center mb-4">
              <h3 style={{ marginBottom: '0.5rem' }}>Common <span className="gradient-text">Billing Questions</span></h3>
            </div>
            <div className="row g-3 justify-content-center" style={{ maxWidth: 900, margin: '0 auto' }}>
              {[
                { q: 'Can I cancel anytime?', a: 'Yes, you can cancel your subscription at any time. You will retain access until the end of your billing period.' },
                { q: 'Is there a student discount?', a: 'The free plan is already designed for students. Verify your student email to get an additional 10% off Pro & Premium plans.' },
                { q: 'What payment methods are accepted?', a: 'We accept all major credit/debit cards, UPI, net banking, and EMI options through Razorpay.' },
                { q: 'Do you offer refunds?', a: 'Yes, we offer a 7-day money-back guarantee on all paid plans, no questions asked.' },
              ].map(({ q, a }) => (
                <div key={q} className="col-md-6">
                  <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>{q}</div>
                    <p style={{ fontSize: '0.88rem', margin: 0 }}>{a}</p>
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
