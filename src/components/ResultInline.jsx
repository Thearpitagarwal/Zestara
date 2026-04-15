import { useStore } from '../store/useStore';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function ResultInline() {
  const { profile } = useStore();

  if (!profile) {
    return <Navigate to="/quiz" />;
  }

  const handleWhatsAppTrigger = () => {
    const phoneNumber = "1234567890"; // Placeholder MVP number
    const text = `Hey Zestara! I just completed my diagnostic audit.\n\nMy Archetype: *${profile.archetype}*\nKey Symptoms: ${profile.symptoms}\n\nI am ready to start my protocol.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="container section" style={{ maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
         <ShieldCheck size={48} color="var(--accent-gold)" style={{ margin: '0 auto 1.5rem auto' }} />
         <div style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Your Diagnostic Result</div>
         <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>{profile.archetype}</h1>
         <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
           Based on your biological markers, this is your clinical reality.
         </p>
      </div>

      <div className="card" style={{ marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Clinical Explanation</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{profile.explanation}</p>
        
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem' }}>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Your Daily Protocol Focus</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {profile.blend_focus.map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Expected Outcomes</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>{profile.outcomes}</p>
        
        <button className="btn btn-primary" onClick={handleWhatsAppTrigger} style={{ padding: '1.5rem 3rem', fontSize: '1.2rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '400px' }}>
          <MessageCircle size={24} style={{ marginRight: '15px' }} />
          Start My Protocol
        </button>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '1.5rem', opacity: 0.7 }}>
          *Clicking will open a secure WhatsApp chat to finalize your routine assignment.
        </p>
      </div>
    </div>
  );
}
