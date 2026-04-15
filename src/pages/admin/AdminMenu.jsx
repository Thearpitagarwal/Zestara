import { useState, useEffect } from 'react';
import { Plus, X, Check, Tag } from 'lucide-react';

const INITIAL_ITEMS = [
  { id: 1, name: 'Morning Adrenal Shot', phase: 'Morning', function: 'Cortisol regulation', archetypes: ['The Depleted Achiever', 'The Wired & Tired'], ingredients: 'Ashwagandha, Rhodiola, Black Pepper Extract' },
  { id: 2, name: 'Fasted Glutamine Shot', phase: 'Morning', function: 'Gut lining repair', archetypes: ['The Gut Builder'], ingredients: 'L-Glutamine, Aloe Vera, Zinc Carnosine' },
  { id: 3, name: 'Immunity Armor Shot', phase: 'Morning', function: 'Immune defense', archetypes: ['The Resilience Seeker'], ingredients: 'Elderberry, Echinacea, Vitamin D3' },
  { id: 4, name: 'Mid-day Matcha Adaptogen', phase: 'Mid-day', function: 'Sustained focus', archetypes: ['The Depleted Achiever'], ingredients: 'Ceremonial Matcha, L-Theanine, Lion\'s Mane' },
  { id: 5, name: 'Digestive Enzyme Booster', phase: 'Mid-day', function: 'Nutrient absorption', archetypes: ['The Gut Builder'], ingredients: 'Bromelain, Papain, Ginger Root' },
  { id: 6, name: 'Focus & Flow Tonic', phase: 'Mid-day', function: 'Cognitive clarity', archetypes: ['The Wired & Tired'], ingredients: 'Bacopa, Ginkgo Biloba, Phosphatidylserine' },
  { id: 7, name: 'Deep Sleep Magnesium Matrix', phase: 'Evening', function: 'Sleep architecture', archetypes: ['The Wired & Tired', 'The Depleted Achiever'], ingredients: 'Magnesium Glycinate, Tart Cherry, Passionflower' },
  { id: 8, name: 'Pre/Probiotic Night Elixir', phase: 'Evening', function: 'Microbiome restoration', archetypes: ['The Gut Builder'], ingredients: 'Lactobacillus Blend, Inulin, Slippery Elm' },
  { id: 9, name: 'Inflammation Flush', phase: 'Evening', function: 'Systemic anti-inflammatory', archetypes: ['The Resilience Seeker', 'The Overtrained Operator'], ingredients: 'Turmeric Curcumin, Boswellia, Omega-3 DHA' },
];

export default function AdminMenu() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('zestara_menu');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', phase: 'Morning', function: '', archetypes: [], ingredients: '' });

  useEffect(() => {
    localStorage.setItem('zestara_menu', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!newItem.name.trim()) return;
    setItems(prev => [...prev, { ...newItem, id: Date.now() }]);
    setNewItem({ name: '', phase: 'Morning', function: '', archetypes: [], ingredients: '' });
    setShowAdd(false);
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const phases = ['Morning', 'Mid-day', 'Evening'];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Protocol Menu</h1>
          <p className="admin-page-subtitle">Define static protocol items tagged by archetype</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)} style={{ padding: '0.75rem 1.5rem' }}>
          {showAdd ? <X size={18} /> : <Plus size={18} />}
          <span style={{ marginLeft: '8px' }}>{showAdd ? 'Cancel' : 'Add Item'}</span>
        </button>
      </div>

      {showAdd && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>New Protocol Item</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>Name</label>
              <input type="text" value={newItem.name} onChange={e => setNewItem(p => ({...p, name: e.target.value}))} placeholder="Morning Shot" />
            </div>
            <div className="admin-form-group">
              <label>Phase</label>
              <select value={newItem.phase} onChange={e => setNewItem(p => ({...p, phase: e.target.value}))}>
                {phases.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="admin-form-group">
              <label>Function</label>
              <input type="text" value={newItem.function} onChange={e => setNewItem(p => ({...p, function: e.target.value}))} placeholder="Cortisol regulation" />
            </div>
            <div className="admin-form-group">
              <label>Ingredients</label>
              <input type="text" value={newItem.ingredients} onChange={e => setNewItem(p => ({...p, ingredients: e.target.value}))} placeholder="Ashwagandha, Rhodiola..." />
            </div>
          </div>
          <button className="btn btn-primary" onClick={addItem} style={{ marginTop: '1.5rem', padding: '0.75rem 2rem' }}>
            <Check size={18} style={{ marginRight: '8px' }} /> Save Item
          </button>
        </div>
      )}

      {phases.map(phase => (
        <div key={phase} className="admin-section">
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: phase === 'Morning' ? '#fbbf24' : phase === 'Mid-day' ? '#60a5fa' : '#a78bfa' }}></span>
            {phase} Phase
          </h2>
          <div className="admin-menu-grid">
            {items.filter(i => i.phase === phase).map(item => (
              <div key={item.id} className="admin-menu-card card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{item.name}</h3>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={16} />
                  </button>
                </div>
                <p style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{item.function}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>{item.ingredients}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {item.archetypes.map((a, i) => (
                    <span key={i} className="admin-tag">
                      <Tag size={10} /> {a}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
