import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: 'What exactly is the "audit"?',
    a: 'A 2-minute diagnostic quiz that maps your current energy levels, gut integrity, stress architecture, immune resilience, and recovery capacity. Based on your responses, our engine assigns you a metabolic archetype and a tailored daily protocol.'
  },
  {
    q: 'Is this a subscription or one-time purchase?',
    a: 'We offer flexible plans: 7-day trial, 14-day reset, and 30-day transformation. No auto-renewals. No hidden charges. You see the results, then you decide.'
  },
  {
    q: 'What are the blends made from?',
    a: 'Whole-plant clinical compounds — ashwagandha, rhodiola, L-glutamine, curcumin, magnesium glycinate, and more. Zero synthetic isolates, zero fillers. Every ingredient is at its clinical effective dosage.'
  },
  {
    q: 'How fast will I see results?',
    a: 'Most users report perceivable shifts in energy, digestion, or sleep quality within 3-5 days. Full metabolic recalibration typically takes 2-4 weeks of consistent protocol adherence.'
  },
  {
    q: 'What if I have dietary restrictions?',
    a: 'All our formulations are plant-based and free from common allergens (gluten, dairy, soy). If you have specific concerns, mention them during the WhatsApp onboarding and we will accommodate.'
  },
  {
    q: 'How do I receive my protocol?',
    a: 'After completing the audit, you will be connected to our team via WhatsApp. Your blends are prepared fresh and delivered to your doorstep within 24 hours of order confirmation.'
  },
  {
    q: 'Can I change my archetype later?',
    a: 'Absolutely. As your body adapts, your needs change. You can retake the audit at any time and your protocol will be recalibrated accordingly.'
  },
];

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
      <div className="faq-question">
        <span>{faq.q}</span>
        <ChevronDown size={20} className="faq-chevron" />
      </div>
      <div className="faq-answer">
        <p>{faq.a}</p>
      </div>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">Zestara.</Link>
          <nav className="site-nav">
            <Link to="/about">Philosophy</Link>
            <Link to="/menu">Protocol</Link>
            <Link to="/quiz" className="btn btn-primary" style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}>Take the audit</Link>
          </nav>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} /> Back
          </Link>

          <div className="section-overline">Support</div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Frequently asked.</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '4rem' }}>
            Everything you need to know about Zestara, the audit, and your protocol.
          </p>

          <div className="faq-list">
            {FAQS.map((faq, i) => <FaqItem key={i} faq={faq} />)}
          </div>

          <div style={{ textAlign: 'center', padding: '5rem 0 2rem', borderTop: '1px solid var(--border-subtle)', marginTop: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Still have questions?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Reach out directly via WhatsApp for immediate support.</p>
            <Link to="/quiz" className="btn btn-primary">
              Take the audit <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
