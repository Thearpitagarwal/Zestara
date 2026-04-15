import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Leaf, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">Zestara.</Link>
          <nav className="site-nav">
            <Link to="/menu">Protocol</Link>
            <Link to="/faq">Support</Link>
            <Link to="/quiz" className="btn btn-primary" style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}>Take the audit</Link>
          </nav>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} /> Back
          </Link>

          <div className="section-overline">Our Philosophy</div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Wellness isn't a product.<br />It's <span style={{ color: 'var(--accent-gold)' }}>a protocol.</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '4rem' }}>
            The supplement industry is broken. Billions of dollars spent on generic pills that address symptoms, not causes. We built Zestara because we were tired of guessing — and tired of watching people guess wrong.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
            <div className="card">
              <Target size={28} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.75rem' }}>Diagnostic-First</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>We don't sell until we understand. The audit is the product. Everything downstream is a consequence of precision.</p>
            </div>
            <div className="card">
              <Leaf size={28} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.75rem' }}>Whole-Plant Clinical</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>No synthetic isolates. No fillers. Formulations sourced from whole botanical compounds at clinical effective dosages.</p>
            </div>
            <div className="card">
              <Heart size={28} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.75rem' }}>Built on Trust</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Our model doesn't work unless you see results. No subscriptions you'll forget about. No opaque ingredients. Full transparency.</p>
            </div>
            <div className="card">
              <Eye size={28} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.75rem' }}>Visible Results</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Most users report perceivable shifts within the first 5 days — not weeks. We engineer for speed and specificity.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', padding: '4rem 0', borderTop: '1px solid var(--border-subtle)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Experience it yourself.</h2>
            <Link to="/quiz" className="btn btn-primary btn-lg">
              Take the audit <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
