import React, { useState } from 'react';
import { Plus, Download, Eye } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import data from '../data/data.json';
import toast from 'react-hot-toast';
import './Billing.css';

const statusColor = s => s === 'Paid' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : 'badge-danger';

export default function Billing() {
  const [bills, setBills] = useState(data.billing);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = bills.filter(b =>
    b.patient.toLowerCase().includes(search.toLowerCase()) ||
    b.id.toLowerCase().includes(search.toLowerCase())
  );

  const total = bills.reduce((s, b) => s + b.amount, 0);
  const paid = bills.filter(b => b.status === 'Paid').reduce((s, b) => s + b.amount, 0);
  const pending = bills.filter(b => b.status === 'Pending').reduce((s, b) => s + b.amount, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Billing</h2>
          <p className="page-subtitle">Manage invoices and payments</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.success('Invoice generation coming soon!')}><Plus size={16} /> New Invoice</button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        {[['Total Revenue', total, '#0EA5E9'], ['Paid', paid, '#22C55E'], ['Pending', pending, '#F59E0B']].map(([l, v, c]) => (
          <div key={l} className="card">
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>{l}</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: c }}>${v.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search invoices..." />
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Invoice ID</th><th>Patient</th><th>Date</th><th>Type</th><th>Amount</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{b.id}</td>
                  <td>{b.patient}</td>
                  <td>{b.date}</td>
                  <td>{b.type}</td>
                  <td style={{ fontWeight: 600 }}>${b.amount.toLocaleString()}</td>
                  <td><span className={`badge ${statusColor(b.status)}`}>{b.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon icon-action" onClick={() => setSelected(b)}><Eye size={15} /></button>
                      <button className="btn-icon icon-action" onClick={() => toast.success(`Downloading ${b.id}...`)}><Download size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Invoice Details">
        {selected && (
          <div className="invoice">
            <div className="invoice-header">
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>HospitalMS</h2>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>123 Medical Center Drive</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 700, fontSize: 16 }}>{selected.id}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.date}</p>
              </div>
            </div>
            <div className="divider" />
            <div className="detail-grid">
              {[['Patient', selected.patient], ['Service Type', selected.type], ['Amount', `$${selected.amount.toLocaleString()}`], ['Status', selected.status]].map(([k, v]) => (
                <div key={k} className="detail-item">
                  <p className="detail-label">{k}</p>
                  <p className="detail-value">{v}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Downloading...')}><Download size={14} /> Download PDF</button>
              {selected.status !== 'Paid' && <button className="btn btn-success btn-sm" onClick={() => { setBills(b => b.map(x => x.id === selected.id ? { ...x, status: 'Paid' } : x)); setSelected(null); toast.success('Marked as paid'); }}>Mark as Paid</button>}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
