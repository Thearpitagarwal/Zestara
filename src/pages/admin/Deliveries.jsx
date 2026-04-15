import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock, SkipForward } from 'lucide-react';

function getTodayDeliveries() {
  const saved = localStorage.getItem('zestara_deliveries_today');
  if (saved) return JSON.parse(saved);

  const subs = localStorage.getItem('zestara_subscribers');
  const subscribers = subs ? JSON.parse(subs) : [
    { id: 1, name: 'Aarav Mehta', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active' },
    { id: 2, name: 'Priya Sharma', archetype: 'The Gut Builder', plan: '14-day', status: 'active' },
    { id: 4, name: 'Sneha Nair', archetype: 'The Resilience Seeker', plan: '7-day', status: 'active' },
    { id: 5, name: 'Vikram Singh', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active' },
    { id: 6, name: 'Ananya Gupta', archetype: 'The Overtrained Operator', plan: '14-day', status: 'active' },
  ];

  return subscribers
    .filter(s => s.status === 'active')
    .map(s => ({
      ...s,
      deliveryStatus: 'pending', // pending | delivered | skipped
      timeSlot: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM'][Math.floor(Math.random() * 4)],
      address: 'Sector ' + Math.floor(Math.random() * 50 + 1) + ', Noida',
    }));
}

export default function Deliveries() {
  const [deliveries, setDeliveries] = useState(getTodayDeliveries);

  useEffect(() => {
    localStorage.setItem('zestara_deliveries_today', JSON.stringify(deliveries));
  }, [deliveries]);

  const markDelivered = (id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, deliveryStatus: 'delivered' } : d));
  };

  const markSkipped = (id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, deliveryStatus: 'skipped' } : d));
  };

  const resetAll = () => {
    setDeliveries(prev => prev.map(d => ({ ...d, deliveryStatus: 'pending' })));
  };

  const delivered = deliveries.filter(d => d.deliveryStatus === 'delivered').length;
  const skipped = deliveries.filter(d => d.deliveryStatus === 'skipped').length;
  const pending = deliveries.filter(d => d.deliveryStatus === 'pending').length;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Today's Deliveries</h1>
          <p className="admin-page-subtitle">{new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
        <button className="btn btn-secondary" onClick={resetAll} style={{ padding: '0.75rem 1.5rem' }}>
          Reset All
        </button>
      </div>

      <div className="admin-delivery-stats">
        <div className="admin-delivery-stat">
          <Clock size={18} color="#fbbf24" />
          <span>{pending} Pending</span>
        </div>
        <div className="admin-delivery-stat">
          <CheckCircle2 size={18} color="#4ade80" />
          <span>{delivered} Delivered</span>
        </div>
        <div className="admin-delivery-stat">
          <SkipForward size={18} color="#f87171" />
          <span>{skipped} Skipped</span>
        </div>
      </div>

      <div className="admin-delivery-grid">
        {deliveries.map(d => (
          <div key={d.id} className={`admin-delivery-card ${d.deliveryStatus}`}>
            <div className="admin-delivery-card-header">
              <div>
                <div className="admin-delivery-name">{d.name}</div>
                <div className="admin-delivery-archetype">{d.archetype}</div>
              </div>
              <span className={`admin-status-badge ${d.deliveryStatus === 'pending' ? 'paused' : d.deliveryStatus === 'delivered' ? 'active' : 'unpaid'}`}>
                {d.deliveryStatus}
              </span>
            </div>
            <div className="admin-delivery-meta">
              <span>🕐 {d.timeSlot}</span>
              <span>📍 {d.address}</span>
            </div>
            {d.deliveryStatus === 'pending' && (
              <div className="admin-delivery-actions">
                <button className="btn btn-primary" onClick={() => markDelivered(d.id)} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1 }}>
                  <CheckCircle2 size={16} style={{ marginRight: '6px' }} /> Delivered
                </button>
                <button className="btn btn-secondary" onClick={() => markSkipped(d.id)} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                  <SkipForward size={16} style={{ marginRight: '6px' }} /> Skip
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
