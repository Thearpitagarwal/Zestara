import { useState, useEffect } from 'react';
import { IndianRupee, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

const INITIAL_PAYMENTS = [
  { id: 1, subscriber: 'Aarav Mehta', amount: 4500, plan: '30-day', date: '2026-03-15', status: 'paid' },
  { id: 2, subscriber: 'Priya Sharma', amount: 2500, plan: '14-day', date: '2026-04-01', status: 'paid' },
  { id: 3, subscriber: 'Rohit Kapoor', amount: 4500, plan: '30-day', date: '2026-03-20', status: 'overdue' },
  { id: 4, subscriber: 'Sneha Nair', amount: 1200, plan: '7-day', date: '2026-04-10', status: 'paid' },
  { id: 5, subscriber: 'Vikram Singh', amount: 4500, plan: '30-day', date: '2026-04-05', status: 'paid' },
  { id: 6, subscriber: 'Ananya Gupta', amount: 2500, plan: '14-day', date: '2026-04-08', status: 'pending' },
];

export default function Billing() {
  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('zestara_billing');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  useEffect(() => {
    localStorage.setItem('zestara_billing', JSON.stringify(payments));
  }, [payments]);

  const togglePaid = (id) => {
    setPayments(prev => prev.map(p =>
      p.id === id ? { ...p, status: p.status === 'paid' ? 'pending' : 'paid' } : p
    ));
  };

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const outstanding = payments.filter(p => p.status !== 'paid').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Billing</h1>
          <p className="admin-page-subtitle">Track payments and outstanding balances</p>
        </div>
      </div>

      <div className="admin-metrics-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <div className="admin-metric-card">
          <div className="admin-metric-icon" style={{ backgroundColor: '#4ade8015', color: '#4ade80' }}>
            <IndianRupee size={22} />
          </div>
          <div>
            <div className="admin-metric-value">₹{totalRevenue.toLocaleString()}</div>
            <div className="admin-metric-label">Total Collected</div>
          </div>
        </div>
        <div className="admin-metric-card">
          <div className="admin-metric-icon" style={{ backgroundColor: '#f8717115', color: '#f87171' }}>
            <AlertTriangle size={22} />
          </div>
          <div>
            <div className="admin-metric-value">₹{outstanding.toLocaleString()}</div>
            <div className="admin-metric-label">Outstanding</div>
          </div>
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Subscriber</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p.id}>
                <td className="admin-td-name">{p.subscriber}</td>
                <td>{p.plan}</td>
                <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>₹{p.amount.toLocaleString()}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{p.date}</td>
                <td>
                  <span className={`admin-status-badge ${p.status === 'paid' ? 'active' : p.status === 'overdue' ? 'unpaid' : 'paused'}`}>
                    {p.status === 'paid' && <CheckCircle2 size={12} style={{ marginRight: 4 }} />}
                    {p.status === 'overdue' && <AlertTriangle size={12} style={{ marginRight: 4 }} />}
                    {p.status === 'pending' && <Clock size={12} style={{ marginRight: 4 }} />}
                    {p.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-secondary" onClick={() => togglePaid(p.id)} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                    {p.status === 'paid' ? 'Mark Unpaid' : 'Mark Paid'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
