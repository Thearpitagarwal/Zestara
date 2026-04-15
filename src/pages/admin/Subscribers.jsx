import { useState, useEffect } from 'react';
import { Plus, Search, Pause, Play, Edit3, Trash2, X, Check } from 'lucide-react';

const INITIAL_SUBSCRIBERS = [
  { id: 1, name: 'Aarav Mehta', phone: '+91 98765 43210', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active', startDate: '2026-03-15', daysRemaining: 15, paid: true },
  { id: 2, name: 'Priya Sharma', phone: '+91 87654 32109', archetype: 'The Gut Builder', plan: '14-day', status: 'active', startDate: '2026-04-01', daysRemaining: 7, paid: true },
  { id: 3, name: 'Rohit Kapoor', phone: '+91 76543 21098', archetype: 'The Wired & Tired', plan: '30-day', status: 'paused', startDate: '2026-03-20', daysRemaining: 22, paid: false },
  { id: 4, name: 'Sneha Nair', phone: '+91 65432 10987', archetype: 'The Resilience Seeker', plan: '7-day', status: 'active', startDate: '2026-04-10', daysRemaining: 3, paid: true },
  { id: 5, name: 'Vikram Singh', phone: '+91 54321 09876', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active', startDate: '2026-04-05', daysRemaining: 20, paid: true },
  { id: 6, name: 'Ananya Gupta', phone: '+91 43210 98765', archetype: 'The Overtrained Operator', plan: '14-day', status: 'active', startDate: '2026-04-08', daysRemaining: 10, paid: true },
];

export default function Subscribers() {
  const [subscribers, setSubscribers] = useState(() => {
    const saved = localStorage.getItem('zestara_subscribers');
    return saved ? JSON.parse(saved) : INITIAL_SUBSCRIBERS;
  });
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSub, setNewSub] = useState({ name: '', phone: '', archetype: 'The Depleted Achiever', plan: '30-day' });

  useEffect(() => {
    localStorage.setItem('zestara_subscribers', JSON.stringify(subscribers));
  }, [subscribers]);

  const filtered = subscribers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.archetype.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setSubscribers(prev => prev.map(s =>
      s.id === id ? { ...s, status: s.status === 'active' ? 'paused' : 'active' } : s
    ));
  };

  const removeSub = (id) => {
    setSubscribers(prev => prev.filter(s => s.id !== id));
  };

  const addSubscriber = () => {
    if (!newSub.name.trim()) return;
    const sub = {
      id: Date.now(),
      ...newSub,
      status: 'active',
      startDate: new Date().toISOString().split('T')[0],
      daysRemaining: newSub.plan === '30-day' ? 30 : newSub.plan === '14-day' ? 14 : 7,
      paid: false,
    };
    setSubscribers(prev => [sub, ...prev]);
    setNewSub({ name: '', phone: '', archetype: 'The Depleted Achiever', plan: '30-day' });
    setShowAddForm(false);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Subscribers</h1>
          <p className="admin-page-subtitle">{subscribers.length} total · {subscribers.filter(s => s.status === 'active').length} active</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ padding: '0.75rem 1.5rem' }}>
          {showAddForm ? <X size={18} /> : <Plus size={18} />}
          <span style={{ marginLeft: '8px' }}>{showAddForm ? 'Cancel' : 'Add Subscriber'}</span>
        </button>
      </div>

      {showAddForm && (
        <div className="admin-add-form card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>New Subscriber</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>Full Name</label>
              <input type="text" value={newSub.name} onChange={e => setNewSub(p => ({...p, name: e.target.value}))} placeholder="John Doe" />
            </div>
            <div className="admin-form-group">
              <label>Phone</label>
              <input type="text" value={newSub.phone} onChange={e => setNewSub(p => ({...p, phone: e.target.value}))} placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="admin-form-group">
              <label>Archetype</label>
              <select value={newSub.archetype} onChange={e => setNewSub(p => ({...p, archetype: e.target.value}))}>
                <option>The Depleted Achiever</option>
                <option>The Gut Builder</option>
                <option>The Wired & Tired</option>
                <option>The Resilience Seeker</option>
                <option>The Overtrained Operator</option>
              </select>
            </div>
            <div className="admin-form-group">
              <label>Plan Duration</label>
              <select value={newSub.plan} onChange={e => setNewSub(p => ({...p, plan: e.target.value}))}>
                <option value="7-day">7 Days</option>
                <option value="14-day">14 Days</option>
                <option value="30-day">30 Days</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary" onClick={addSubscriber} style={{ marginTop: '1.5rem', padding: '0.75rem 2rem' }}>
            <Check size={18} style={{ marginRight: '8px' }} /> Save Subscriber
          </button>
        </div>
      )}

      <div className="admin-search-bar">
        <Search size={18} />
        <input type="text" placeholder="Search by name or archetype..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Archetype</th>
              <th>Plan</th>
              <th>Days Left</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(sub => (
              <tr key={sub.id}>
                <td className="admin-td-name">{sub.name}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{sub.phone}</td>
                <td className="admin-td-archetype">{sub.archetype}</td>
                <td>{sub.plan}</td>
                <td>
                  <div className="admin-days-bar">
                    <div className="admin-days-fill" style={{ width: `${(sub.daysRemaining / (sub.plan === '30-day' ? 30 : sub.plan === '14-day' ? 14 : 7)) * 100}%` }}></div>
                    <span>{sub.daysRemaining}d</span>
                  </div>
                </td>
                <td>
                  <span className={`admin-status-badge ${sub.status}`}>{sub.status}</span>
                </td>
                <td>
                  <div className="admin-actions">
                    <button onClick={() => toggleStatus(sub.id)} title={sub.status === 'active' ? 'Pause' : 'Resume'}>
                      {sub.status === 'active' ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <button onClick={() => removeSub(sub.id)} title="Remove" className="admin-action-danger">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
