import { useState } from 'react';
import { useStore } from '../store/useStore';
import { calculateArchetype } from '../utils/archetypeEngine';
import ResultInline from '../components/ResultInline';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const QUIZ_STEPS = [
  {
    id: 'step_1',
    title: 'Biometric Basics',
    question: 'How would you describe your baseline energy over the last 30 days?',
    options: [
      { id: 'opt_1a', label: 'Consistent. I wake up rested and maintain focus.', value: 'balanced' },
      { id: 'opt_1b', label: 'Fatigued. I hit a heavy wall most afternoons.', value: 'fatigue' },
      { id: 'opt_1c', label: 'Wired. I survive on caffeine but crash hard.', value: 'caffeine' },
    ]
  },
  {
    id: 'step_2',
    title: 'Gut Integrity',
    question: 'How predictable is your digestion?',
    options: [
      { id: 'opt_2a', label: 'Optimized. Zero bloating, highly consistent.', value: 'optimal_gut' },
      { id: 'opt_2b', label: 'Irregular. Frequent bloating or discomfort after meals.', value: 'bloating' },
      { id: 'opt_2c', label: 'Sluggish. Slow digestion, leaving me feeling heavy.', value: 'irregular' },
    ]
  },
  {
    id: 'step_3',
    title: 'Metabolic Signals',
    question: 'How resilient does your immune system feel?',
    options: [
      { id: 'opt_3a', label: 'Robust. I rarely get sick and recover fast.', value: 'strong' },
      { id: 'opt_3b', label: 'Vulnerable. I catch colds easily and they linger.', value: 'sick cold' },
      { id: 'opt_3c', label: 'Inflamed. Constant aches, brain fog, or low-grade symptoms.', value: 'inflammation' },
    ]
  },
  {
    id: 'step_4',
    title: 'Stress Architecture',
    question: 'What happens when your mental load increases?',
    options: [
      { id: 'opt_4a', label: 'I process it cleanly and leave work at work.', value: 'resilient' },
      { id: 'opt_4b', label: 'My mind races and it severely impacts my sleep.', value: 'anxiety' },
      { id: 'opt_4c', label: 'I disconnect and feel completely drained or apathetic.', value: 'sleep' },
    ]
  },
  {
    id: 'step_5',
    title: 'Recovery Context',
    question: 'Describe your physical recovery protocols:',
    options: [
      { id: 'opt_5a', label: 'I bounce back quickly from intense physical load.', value: 'agile' },
      { id: 'opt_5b', label: 'My joints are stiff and muscles stay sore for days.', value: 'stiff' },
      { id: 'opt_5c', label: 'I don’t move enough to require heavy recovery.', value: 'sedentary' },
    ]
  }
];

export default function QuizFlow() {
  const { quizAnswers, updateQuizAnswer, saveProfile } = useStore();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isBuildingProfile, setIsBuildingProfile] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const step = QUIZ_STEPS[currentStepIndex];
  const progress = ((currentStepIndex + 1) / QUIZ_STEPS.length) * 100;

  const handleSelect = (val) => {
    updateQuizAnswer(step.id, val);
  };

  const handleNext = () => {
    if (!quizAnswers[step.id]) return; // prevent moving without selection
    
    if (currentStepIndex < QUIZ_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Finish Quiz
      setIsBuildingProfile(true);
      setTimeout(() => {
        const archetype = calculateArchetype(quizAnswers);
        saveProfile(archetype);
        setIsBuildingProfile(false);
        setShowResult(true);
      }, 1500); // Simulate processing time
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  if (showResult) {
    return <ResultInline />;
  }

  if (isBuildingProfile) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', animation: 'pulse 1.5s infinite' }}>Mapping out your biology...</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Processing biome, metabolic, and stress indicators.</p>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 1; text-shadow: 0 0 20px var(--accent-gold); }
            100% { opacity: 0.6; }
          }
        `}} />
      </div>
    );
  }

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Quiz Header & Progress */}
      <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Zestara.</Link>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {String(currentStepIndex + 1).padStart(2, '0')} / {String(QUIZ_STEPS.length).padStart(2, '0')}
        </div>
      </div>
      <div style={{ width: '100%', height: '2px', backgroundColor: 'var(--border-subtle)' }}>
        <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--accent-gold)', transition: 'width 0.3s ease' }}></div>
      </div>

      {/* Quiz Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ maxWidth: '600px', width: '100%' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {step.title}
          </div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>{step.question}</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {step.options.map(opt => (
              <div 
                key={opt.id}
                className={`radio-card ${quizAnswers[step.id] === opt.value ? 'selected' : ''}`}
                onClick={() => handleSelect(opt.value)}
              >
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  borderRadius: '50%', 
                  border: `2px solid ${quizAnswers[step.id] === opt.value ? 'var(--accent-gold)' : 'var(--border-subtle)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {quizAnswers[step.id] === opt.value && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }} />}
                </div>
                <div style={{ fontSize: '1.1rem' }}>{opt.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
            <button className="btn btn-secondary" onClick={handleBack} style={{ opacity: currentStepIndex === 0 ? 0 : 1, pointerEvents: currentStepIndex === 0 ? 'none' : 'auto' }}>
               <ArrowLeft size={18} style={{ marginRight: '10px' }} /> Back
            </button>
            <button className="btn btn-primary" onClick={handleNext} disabled={!quizAnswers[step.id]} style={{ opacity: !quizAnswers[step.id] ? 0.5 : 1 }}>
              {currentStepIndex === QUIZ_STEPS.length - 1 ? 'See Results' : 'Next'} <ArrowRight size={18} style={{ marginLeft: '10px' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
