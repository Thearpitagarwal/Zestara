import { useState, useEffect } from 'react';
import { Users, Truck, CreditCard, TrendingUp, Activity, AlertCircle } from 'lucide-react';

function getAdminData() {
  const saved = localStorage.getItem('zestara_admin');
  return saved ? JSON.parse(saved) : {
    subscribers: [
      { id: 1, name: 'Aarav Mehta', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active', startDate: '2026-03-15', paid: true },
      { id: 2, name: 'Priya Sharma', archetype: 'The Gut Builder', plan: '14-day', status: 'active', startDate: '2026-04-01', paid: true },
      { id: 3, name: 'Rohit Kapoor', archetype: 'The Wired & Tired', plan: '30-day', status: 'paused', startDate: '2026-03-20', paid: false },
      { id: 4, name: 'Sneha Nair', archetype: 'The Resilience Seeker', plan: '7-day', status: 'active', startDate: '2026-04-10', paid: true },
      { id: 5, name: 'Vikram Singh', archetype: 'The Depleted Achiever', plan: '30-day', status: 'active', startDate: '2026-04-05', paid: true },
    ],
    deliveries: [],
    payments: [],
  };
}

export default function Dashboard() {
  const [data] = useState(getAdminData);
  const activeSubs = data.subscribers.filter(s => s.status === 'active').length;
  const pausedSubs = data.subscribers.filter(s => s.status === 'paused').length;
  const unpaid = data.subscribers.filter(s => !s.paid).length;

  const metrics = [
    { label: 'Active Subscribers', value: activeSubs, icon: Users, color: '#4ade80' },
    { label: 'Today\'s Deliveries', value: activeSubs, icon: Truck, color: '#60a5fa' },
    { label: 'Paused Plans', value: pausedSubs, icon: AlertCircle, color: '#fbbf24' },
    { label: 'Outstanding', value: `₹${unpaid * 1500}`, icon: CreditCard, color: '#f87171' },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p className="admin-page-subtitle">Operations overview for today</p>
      </div>

      <div className="admin-metrics-grid">
        {metrics.map((m, i) => (
          <div key={i} className="admin-metric-card">
            <div className="admin-metric-icon" style={{ backgroundColor: `${m.color}15`, color: m.color }}>
              <m.icon size={22} />
            </div>
            <div>
              <div className="admin-metric-value">{m.value}</div>
              <div className="admin-metric-label">{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-section">
        <h2>Recent Subscribers</h2>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Archetype</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {data.subscribers.map(sub => (
                <tr key={sub.id}>
                  <td className="admin-td-name">{sub.name}</td>
                  <td className="admin-td-archetype">{sub.archetype}</td>
                  <td>{sub.plan}</td>
                  <td>
                    <span className={`admin-status-badge ${sub.status}`}>{sub.status}</span>
                  </td>
                  <td>
                    <span className={`admin-status-badge ${sub.paid ? 'paid' : 'unpaid'}`}>
                      {sub.paid ? 'Paid' : 'Due'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
