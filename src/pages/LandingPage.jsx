import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Zap, Sparkles, Droplets, Star, ChevronRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

function AnimateIn({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`animate-on-scroll ${className}`}>
      {children}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="landing">
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="container">
          <div className="logo">Zestara.</div>
          <nav className="site-nav">
            <Link to="/about">Philosophy</Link>
            <Link to="/menu">Protocol</Link>
            <Link to="/faq">Support</Link>
            <Link to="/quiz" className="btn btn-primary" style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}>
              Take the audit
            </Link>
          </nav>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="hero-bg-glow"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <AnimateIn>
              <div className="hero-badge">
                <Sparkles size={14} />
                <span>Diagnostic Nutrition</span>
              </div>
            </AnimateIn>
            <AnimateIn delay={100}>
              <h1 className="hero-headline">
                Stop guessing<br />your <span className="hero-highlight">nutrition.</span>
              </h1>
            </AnimateIn>
            <AnimateIn delay={200}>
              <p className="hero-sub">
                A diagnostic-driven functional nutrition system. We audit your biology and assign a daily protocol designed to repair, optimize, and elevate.
              </p>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="hero-cta-group">
                <Link to="/quiz" className="btn btn-primary btn-lg">
                  Take the audit <ArrowRight size={18} />
                </Link>
                <span className="hero-cta-note">2 minutes · 100% free</span>
              </div>
            </AnimateIn>
          </div>
          <div className="hero-visual">
            <AnimateIn delay={400}>
              <div className="hero-visual-card">
                <div className="hero-visual-inner">
                  <Droplets size={64} strokeWidth={1} />
                  <div className="hero-visual-label">Your protocol<br />begins here.</div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section className="section section-problem">
        <div className="container">
          <AnimateIn>
            <div className="section-overline">The Problem</div>
            <h2 className="section-heading">Sound familiar?</h2>
          </AnimateIn>
          <div className="problem-grid">
            <AnimateIn delay={100}>
              <div className="problem-card">
                <div className="problem-icon">
                  <Zap size={28} />
                </div>
                <h3>Low Energy & Fatigue</h3>
                <p>You're relying on stimulants to survive the afternoon crash. Your adrenals are compromised, and no "energy drink" is fixing the root cause.</p>
              </div>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="problem-card">
                <div className="problem-icon">
                  <Leaf size={28} />
                </div>
                <h3>Gut Distress</h3>
                <p>Bloating, irregularity, brain fog after meals. Your microbiome lacks the diversity required for proper nutrient absorption.</p>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="problem-card">
                <div className="problem-icon">
                  <Shield size={28} />
                </div>
                <h3>Inconsistency</h3>
                <p>Buying generic supplements that don't address your root cause. You start systems but drop them because they weren't built for your biology.</p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* 3. SYSTEM EXPLANATION */}
      <section className="section section-system">
        <div className="container">
          <AnimateIn>
            <div className="section-overline">How It Works</div>
            <h2 className="section-heading">The Zestara System.</h2>
            <p className="section-subheading">
              We don't do generic multivitamins. We assign clinical-grade botanical protocols based on an exact audit of your current state.
            </p>
          </AnimateIn>

          <div className="system-steps">
            <AnimateIn delay={100}>
              <div className="system-step">
                <div className="system-step-number">01</div>
                <div className="system-step-line"></div>
                <div className="system-step-content">
                  <h3>Take the Audit</h3>
                  <p>A comprehensive 2-minute diagnostic mapping your energy, gut health, stress axis, and recovery capacity.</p>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="system-step">
                <div className="system-step-number">02</div>
                <div className="system-step-line"></div>
                <div className="system-step-content">
                  <h3>Get Your Archetype</h3>
                  <p>Our engine processes your symptoms and assigns you a specific metabolic profile with targeted nutritional interventions.</p>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="system-step active">
                <div className="system-step-number">03</div>
                <div className="system-step-line"></div>
                <div className="system-step-content">
                  <h3>Follow the Protocol</h3>
                  <p>You receive a tailored 3-phase daily regimen — morning, mid-day, and evening — to recalibrate your baseline within weeks.</p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* 4. ARCHETYPE PREVIEW */}
      <section className="section section-archetypes">
        <div className="container">
          <AnimateIn>
            <div className="section-header-row">
              <div>
                <div className="section-overline">Clinical Profiles</div>
                <h2 className="section-heading">Which one are you?</h2>
              </div>
              <Link to="/quiz" className="btn btn-secondary">
                Find your type <ChevronRight size={16} />
              </Link>
            </div>
          </AnimateIn>

          <div className="archetype-grid">
            <AnimateIn delay={100}>
              <div className="archetype-card blurred">
                <div className="archetype-label">Profile 01</div>
                <h3>The Gut Builder</h3>
                <p>Microbiome restoration architecture for systemic bloating and nutrient malabsorption.</p>
                <div className="archetype-tags">
                  <span>Gut Health</span>
                  <span>Digestion</span>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="archetype-card featured">
                <div className="archetype-label">Profile 02</div>
                <h3>The Depleted Achiever</h3>
                <p>Adrenal recalibration for chronic fatigue and stimulant dependency loops.</p>
                <div className="archetype-tags">
                  <span>Energy</span>
                  <span>Focus</span>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="archetype-card blurred">
                <div className="archetype-label">Profile 03</div>
                <h3>The Wired & Tired</h3>
                <p>Nervous system down-regulation for broken sleep cycles and chronic mental overload.</p>
                <div className="archetype-tags">
                  <span>Sleep</span>
                  <span>Stress</span>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={400}>
              <div className="archetype-card blurred">
                <div className="archetype-label">Profile 04</div>
                <h3>The Resilience Seeker</h3>
                <p>Immune defense stacking for frequent illness and systemic vulnerability.</p>
                <div className="archetype-tags">
                  <span>Immunity</span>
                  <span>Recovery</span>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* 5. PROTOCOL / DAILY SYSTEM */}
      <section className="section section-protocol">
        <div className="container">
          <AnimateIn>
            <div className="section-overline">Your Daily System</div>
            <h2 className="section-heading">Three phases. One protocol.</h2>
            <p className="section-subheading">Every day, your protocol delivers targeted functional compounds at the exact times your body needs them.</p>
          </AnimateIn>

          <div className="protocol-grid">
            <AnimateIn delay={100}>
              <div className="protocol-card">
                <div className="protocol-phase morning">Morning</div>
                <h3>The Activation Shot</h3>
                <p className="protocol-desc">Kickstart your HPA axis, flush overnight cortisol, and prime cellular energy pathways.</p>
                <div className="protocol-meta">
                  <span className="protocol-function">Cortisol Regulation</span>
                  <span className="protocol-archetype">All Archetypes</span>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="protocol-card">
                <div className="protocol-phase midday">Mid-day</div>
                <h3>The Sustain Boost</h3>
                <p className="protocol-desc">Prevent the afternoon crash, enhance cognitive clarity, and maintain metabolic momentum.</p>
                <div className="protocol-meta">
                  <span className="protocol-function">Sustained Focus</span>
                  <span className="protocol-archetype">Archetype-specific</span>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="protocol-card">
                <div className="protocol-phase evening">Evening</div>
                <h3>The Recovery Blend</h3>
                <p className="protocol-desc">Activate parasympathetic mode, repair cellular damage, and prime deep restorative sleep.</p>
                <div className="protocol-meta">
                  <span className="protocol-function">Deep Recovery</span>
                  <span className="protocol-archetype">Archetype-specific</span>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* 6. FRESHNESS SECTION */}
      <section className="section section-fresh">
        <div className="container fresh-container">
          <AnimateIn>
            <div className="fresh-visual">
              <div className="fresh-icon-ring">
                <Droplets size={56} strokeWidth={1} />
              </div>
            </div>
          </AnimateIn>
          <AnimateIn delay={150}>
            <div className="fresh-text">
              <div className="section-overline">Freshness Guarantee</div>
              <h2 className="section-heading">Blended today.<br />Delivered tomorrow.</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                We don't warehouse. Every blend is formulated from whole-plant clinical ingredients, cold-pressed and delivered within 24 hours. No synthetics, no fillers, no shelf decay.
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* 7. SOCIAL PROOF */}
      <section className="section section-proof">
        <div className="container">
          <AnimateIn>
            <div className="section-overline">Real People</div>
            <h2 className="section-heading">What they're saying.</h2>
          </AnimateIn>

          <div className="proof-grid">
            <AnimateIn delay={100}>
              <div className="proof-card">
                <div className="proof-stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
                </div>
                <p className="proof-quote">"I was on 4 cups of coffee a day. After 2 weeks on the Depleted Achiever protocol, I wake up clear and don't crash until night. This is clinical."</p>
                <div className="proof-author">
                  <div className="proof-avatar">A</div>
                  <div>
                    <div className="proof-name">Aarav M.</div>
                    <div className="proof-role">Software Engineer, Bangalore</div>
                  </div>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={200}>
              <div className="proof-card">
                <div className="proof-stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
                </div>
                <p className="proof-quote">"My bloating was ruining my life. The Gut Builder protocol literally fixed it in 10 days. Every blend tastes fresh — you can tell it's real."</p>
                <div className="proof-author">
                  <div className="proof-avatar">P</div>
                  <div>
                    <div className="proof-name">Priya S.</div>
                    <div className="proof-role">Marketing Director, Mumbai</div>
                  </div>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn delay={300}>
              <div className="proof-card">
                <div className="proof-stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
                </div>
                <p className="proof-quote">"I'm sleeping through the night for the first time in years. The magnesium matrix blend is nothing like a pill — you feel it working in 20 minutes."</p>
                <div className="proof-author">
                  <div className="proof-avatar">R</div>
                  <div>
                    <div className="proof-name">Rohit K.</div>
                    <div className="proof-role">Founder, Delhi NCR</div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="section section-final-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimateIn>
            <h2 className="final-cta-heading">Ready to optimize?</h2>
            <p className="final-cta-sub">Take the 2-minute audit. Get your archetype. Start the protocol.</p>
            <Link to="/quiz" className="btn btn-primary btn-lg">
              Take the 2-minute audit <ArrowRight size={20} />
            </Link>
          </AnimateIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="logo">Zestara.</div>
            <p>Diagnostic-driven functional nutrition.</p>
          </div>
          <div className="footer-links">
            <Link to="/about">Philosophy</Link>
            <Link to="/menu">Protocol</Link>
            <Link to="/faq">Support</Link>
            <Link to="/admin">Operations</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
