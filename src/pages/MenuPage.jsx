import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sun, CloudSun, Moon, Lock } from 'lucide-react';

const PROTOCOL_ITEMS = [
  { phase: 'Morning', icon: Sun, color: '#fbbf24', items: [
    { name: 'Morning Adrenal Shot', fn: 'Cortisol regulation', desc: 'Ashwagandha, Rhodiola, Black Pepper Extract' },
    { name: 'Fasted Glutamine Shot', fn: 'Gut lining repair', desc: 'L-Glutamine, Aloe Vera, Zinc Carnosine' },
    { name: 'Immunity Armor Shot', fn: 'Immune defense', desc: 'Elderberry, Echinacea, Vitamin D3' },
  ]},
  { phase: 'Mid-day', icon: CloudSun, color: '#60a5fa', items: [
    { name: 'Matcha Adaptogen Blend', fn: 'Sustained focus', desc: 'Ceremonial Matcha, L-Theanine, Lion\'s Mane' },
    { name: 'Digestive Enzyme Booster', fn: 'Nutrient absorption', desc: 'Bromelain, Papain, Ginger Root' },
    { name: 'Focus & Flow Tonic', fn: 'Cognitive clarity', desc: 'Bacopa, Ginkgo Biloba, Phosphatidylserine' },
  ]},
  { phase: 'Evening', icon: Moon, color: '#a78bfa', items: [
    { name: 'Deep Sleep Magnesium Matrix', fn: 'Sleep architecture', desc: 'Magnesium Glycinate, Tart Cherry, Passionflower' },
    { name: 'Pre/Probiotic Night Elixir', fn: 'Microbiome restoration', desc: 'Lactobacillus Blend, Inulin, Slippery Elm' },
    { name: 'Inflammation Flush', fn: 'Systemic anti-inflammatory', desc: 'Turmeric Curcumin, Boswellia, Omega-3 DHA' },
  ]},
];

export default function MenuPage() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">Zestara.</Link>
          <nav className="site-nav">
            <Link to="/about">Philosophy</Link>
            <Link to="/faq">Support</Link>
            <Link to="/quiz" className="btn btn-primary" style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}>Take the audit</Link>
          </nav>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} /> Back
          </Link>

          <div className="section-overline">Protocol Catalog</div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>The Protocol.</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '1rem', maxWidth: '600px' }}>
            Clinical-grade botanical compounds formulated for your specific archetype. We don't sell randomly — everything is protocol-assigned.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontSize: '0.9rem', marginBottom: '4rem' }}>
            <Lock size={14} /> Your exact protocol is unlocked after the audit
          </div>

          {PROTOCOL_ITEMS.map(phase => (
            <div key={phase.phase} style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <phase.icon size={22} color={phase.color} />
                <h2 style={{ fontSize: '1.8rem' }}>{phase.phase} Phase</h2>
              </div>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {phase.items.map((item, i) => (
                  <div key={i} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '2rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', fontWeight: 500 }}>{item.fn}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ textAlign: 'center', padding: '4rem 0', borderTop: '1px solid var(--border-subtle)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Discover your protocol.</h2>
            <Link to="/quiz" className="btn btn-primary btn-lg">
              Take the audit <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
