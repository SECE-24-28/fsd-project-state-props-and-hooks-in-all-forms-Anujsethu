import React from 'react';
import { Download, CreditCard } from 'lucide-react';
import data from '../data/data.json';
import toast from 'react-hot-toast';

const statusColor = s => s === 'Paid' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : 'badge-danger';

export default function MyBilling() {
  const bills = data.billing.filter(b => b.patient === 'Alice Johnson');
  const total = bills.reduce((s, b) => s + b.amount, 0);
  const paid = bills.filter(b => b.status === 'Paid').reduce((s, b) => s + b.amount, 0);
  const due = bills.filter(b => b.status !== 'Paid').reduce((s, b) => s + b.amount, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">My Bills</h2>
          <p className="page-subtitle">View and pay your invoices</p>
        </div>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        {[['Total Billed', total, '#0EA5E9'], ['Amount Paid', paid, '#22C55E'], ['Amount Due', due, '#F59E0B']].map(([l, v, c]) => (
          <div key={l} className="card">
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>{l}</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: c }}>${v.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {bills.map(b => (
          <div key={b.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <CreditCard size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700 }}>{b.id} — {b.type}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{b.date}</p>
            </div>
            <p style={{ fontWeight: 700, fontSize: 16 }}>${b.amount.toLocaleString()}</p>
            <span className={`badge ${statusColor(b.status)}`}>{b.status}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {b.status !== 'Paid' && (
                <button className="btn btn-primary btn-sm" onClick={() => toast.success('Redirecting to payment...')}>Pay Now</button>
              )}
              <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Downloading...')}><Download size={14} /></button>
            </div>
          </div>
        ))}
        {bills.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No bills found</div>
        )}
      </div>
    </div>
  );
}
