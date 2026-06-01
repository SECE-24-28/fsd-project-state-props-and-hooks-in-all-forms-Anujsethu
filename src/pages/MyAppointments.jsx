import React, { useState } from 'react';
import { Plus, Clock, Calendar } from 'lucide-react';
import Modal from '../components/Modal';
import data from '../data/data.json';
import toast from 'react-hot-toast';

const statusColor = s => s === 'Confirmed' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : s === 'Cancelled' ? 'badge-danger' : 'badge-primary';
const empty = { doctor: '', department: '', date: '', time: '', type: 'Consultation', notes: '' };

export default function MyAppointments() {
  const [appointments, setAppointments] = useState(
    data.appointments.filter(a => a.patient === 'Alice Johnson')
  );
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [tab, setTab] = useState('upcoming');

  const upcoming = appointments.filter(a => a.status !== 'Completed' && a.status !== 'Cancelled');
  const past = appointments.filter(a => a.status === 'Completed' || a.status === 'Cancelled');
  const displayed = tab === 'upcoming' ? upcoming : past;

  const validate = () => {
    const e = {};
    if (!form.doctor) e.doctor = 'Required';
    if (!form.date) e.date = 'Required';
    if (!form.time) e.time = 'Required';
    return e;
  };

  const handleBook = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setAppointments(a => [...a, { ...form, id: Date.now(), patient: 'Alice Johnson', status: 'Pending' }]);
    toast.success('Appointment request sent!');
    setModal(false);
    setForm(empty);
  };

  const handleCancel = id => {
    setAppointments(a => a.map(x => x.id === id ? { ...x, status: 'Cancelled' } : x));
    toast.success('Appointment cancelled');
  };

  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">My Appointments</h2>
          <p className="page-subtitle">{upcoming.length} upcoming · {past.length} past</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(empty); setErrors({}); setModal(true); }}>
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['upcoming', 'past'].map(t => (
          <button key={t} className={`filter-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'upcoming' ? `Upcoming (${upcoming.length})` : `Past (${past.length})`}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {displayed.map(a => (
          <div key={a.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Calendar size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 15 }}>{a.doctor}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{a.department} · {a.type}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={12} /> {a.date} at {a.time}
              </p>
            </div>
            <span className={`badge ${statusColor(a.status)}`}>{a.status}</span>
            {a.status === 'Pending' || a.status === 'Confirmed' ? (
              <button className="btn btn-danger btn-sm" onClick={() => handleCancel(a.id)}>Cancel</button>
            ) : null}
          </div>
        ))}
        {displayed.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
            <Calendar size={32} style={{ marginBottom: 8, opacity: 0.4 }} />
            <p>No {tab} appointments</p>
          </div>
        )}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Book New Appointment" size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label">Doctor *</label>
            <select className={`form-control ${errors.doctor ? 'error' : ''}`} value={form.doctor} onChange={set('doctor')}>
              <option value="">Select a doctor</option>
              {data.doctors.map(d => <option key={d.id}>{d.name} — {d.specialization}</option>)}
            </select>
            {errors.doctor && <span className="form-error">{errors.doctor}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-control" value={form.department} onChange={set('department')}>
              <option value="">Select department</option>
              {data.departments.map(d => <option key={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className={`form-control ${errors.date ? 'error' : ''}`} type="date" value={form.date} onChange={set('date')} min={new Date().toISOString().split('T')[0]} />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Time *</label>
              <input className={`form-control ${errors.time ? 'error' : ''}`} type="time" value={form.time} onChange={set('time')} />
              {errors.time && <span className="form-error">{errors.time}</span>}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Appointment Type</label>
            <select className="form-control" value={form.type} onChange={set('type')}>
              {['Consultation', 'Follow-up', 'Check-up', 'Emergency'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <textarea className="form-control" rows={2} placeholder="Describe your symptoms..." value={form.notes} onChange={set('notes')} style={{ resize: 'vertical' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleBook}>Book Appointment</button>
        </div>
      </Modal>
    </div>
  );
}
