import React, { useState } from 'react';
import { Plus, Download, Eye, Edit2, Trash2 } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { useHospital } from '../context/HospitalContext';
import toast from 'react-hot-toast';
import './Billing.css';

const statusColor = s => s === 'Paid' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : 'badge-danger';
const empty = { patient: '', date: '', amount: '', status: 'Pending', type: 'Consultation' };

export default function Billing() {
  const { billing, addBill, updateBill, deleteBill, patients } = useHospital();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null); // 'view' | 'add' | 'edit'
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const filtered = billing.filter(b =>
    b.patient.toLowerCase().includes(search.toLowerCase()) ||
    b.id.toLowerCase().includes(search.toLowerCase())
  );

  const total = billing.reduce((s, b) => s + Number(b.amount), 0);
  const paid = billing.filter(b => b.status === 'Paid').reduce((s, b) => s + Number(b.amount), 0);
  const pending = billing.filter(b => b.status === 'Pending').reduce((s, b) => s + Number(b.amount), 0);

  const validate = () => {
    const e = {};
    if (!form.patient.trim()) e.patient = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const openAdd = () => { setForm({ ...empty, date: new Date().toISOString().split('T')[0] }); setErrors({}); setModal('add'); };
  const openEdit = b => { setForm({ ...b }); setErrors({}); setSelected(b); setModal('edit'); };
  const openView = b => { setSelected(b); setModal('view'); };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (modal === 'add') {
      addBill(payload);
      toast.success('Invoice created');
    } else {
      updateBill({ ...payload, id: selected.id });
      toast.success('Invoice updated');
    }
    setModal(null);
  };

  const handleDelete = id => { deleteBill(id); toast.success('Invoice deleted'); };
  const markPaid = id => { updateBill({ ...billing.find(b => b.id === id), status: 'Paid' }); toast.success('Marked as paid'); setModal(null); };

  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Billing</h2>
          <p className="page-subtitle">Manage invoices and payments</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> New Invoice</button>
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
                  <td style={{ fontWeight: 600 }}>${Number(b.amount).toLocaleString()}</td>
                  <td><span className={`badge ${statusColor(b.status)}`}>{b.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon icon-action" onClick={() => openView(b)}><Eye size={15} /></button>
                      <button className="btn-icon icon-action" onClick={() => openEdit(b)}><Edit2 size={15} /></button>
                      <button className="btn-icon icon-action" onClick={() => toast.success(`Downloading ${b.id}...`)}><Download size={15} /></button>
                      <button className="btn-icon icon-action danger" onClick={() => handleDelete(b.id)}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No invoices found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'add' ? 'New Invoice' : 'Edit Invoice'}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Patient *</label>
            <select className={`form-control ${errors.patient ? 'error' : ''}`} value={form.patient} onChange={set('patient')}>
              <option value="">Select patient</option>
              {patients.map(p => <option key={p.id}>{p.name}</option>)}
            </select>
            {errors.patient && <span className="form-error">{errors.patient}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Amount ($) *</label>
            <input className={`form-control ${errors.amount ? 'error' : ''}`} type="number" value={form.amount} onChange={set('amount')} placeholder="0.00" />
            {errors.amount && <span className="form-error">{errors.amount}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Date *</label>
            <input className={`form-control ${errors.date ? 'error' : ''}`} type="date" value={form.date} onChange={set('date')} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Type</label>
            <select className="form-control" value={form.type} onChange={set('type')}>
              {['Consultation','Surgery','Lab Test','X-Ray','Emergency','Pharmacy'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={set('status')}>
              <option>Pending</option><option>Paid</option><option>Overdue</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>{modal === 'add' ? 'Create Invoice' : 'Save Changes'}</button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal isOpen={modal === 'view'} onClose={() => setModal(null)} title="Invoice Details">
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
              {[['Patient', selected.patient], ['Service Type', selected.type], ['Amount', `$${Number(selected.amount).toLocaleString()}`], ['Status', selected.status]].map(([k, v]) => (
                <div key={k} className="detail-item">
                  <p className="detail-label">{k}</p>
                  <p className="detail-value">{v}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Downloading...')}><Download size={14} /> Download PDF</button>
              {selected.status !== 'Paid' && (
                <button className="btn btn-success btn-sm" onClick={() => markPaid(selected.id)}>Mark as Paid</button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
