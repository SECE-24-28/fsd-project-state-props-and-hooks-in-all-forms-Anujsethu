import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Calendar } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { useHospital } from '../context/HospitalContext';
import toast from 'react-hot-toast';

const empty = { patient: '', doctor: '', department: '', date: '', time: '', type: 'Consultation', status: 'Pending' };
const statusColor = s => s === 'Confirmed' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : s === 'Cancelled' ? 'badge-danger' : 'badge-primary';

// AppointmentCard component — demonstrates props usage
function AppointmentCard({ patientName, doctorName, appointmentDate, status }) {
  return (
    <div style={{ padding: '6px 0', fontSize: 13, borderBottom: '1px solid var(--border)' }}>
      <strong>{patientName}</strong> with {doctorName} on {appointmentDate}
      <span className={`badge ${statusColor(status)}`} style={{ marginLeft: 8 }}>{status}</span>
    </div>
  );
}

export default function Appointments() {
  const { appointments, addAppointment, updateAppointment, deleteAppointment, patients, doctors } = useHospital();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const filtered = appointments.filter(a => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) || a.doctor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const validate = () => {
    const e = {};
    if (!form.patient.trim()) e.patient = 'Required';
    if (!form.doctor.trim()) e.doctor = 'Required';
    if (!form.date) e.date = 'Required';
    else if (new Date(form.date) < new Date(new Date().toDateString())) e.date = 'Date cannot be in the past';
    if (!form.time) e.time = 'Required';
    return e;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (modal === 'add') {
      addAppointment(form);
      toast.success('Appointment booked');
    } else {
      updateAppointment({ ...form, id: selected.id });
      toast.success('Appointment updated');
    }
    setModal(null);
  };

  const handleDelete = id => { deleteAppointment(id); toast.success('Appointment removed'); };
  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Appointments</h2>
          <p className="page-subtitle">{appointments.length} total appointments</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(empty); setErrors({}); setModal('add'); }}>
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      {/* Status summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        {[['All', appointments.length, '#0EA5E9'], ['Confirmed', appointments.filter(a=>a.status==='Confirmed').length, '#22C55E'], ['Pending', appointments.filter(a=>a.status==='Pending').length, '#F59E0B'], ['Cancelled', appointments.filter(a=>a.status==='Cancelled').length, '#EF4444']].map(([s, c, col]) => (
          <button key={s} className="card" style={{ textAlign: 'left', cursor: 'pointer', borderColor: statusFilter === s ? col : 'var(--border)', borderWidth: 2 }} onClick={() => setStatusFilter(s)}>
            <p style={{ fontSize: 22, fontWeight: 700, color: col }}>{c}</p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{s}</p>
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search appointments..." />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 13 }}>
            <Calendar size={14} /> {filtered.length} results
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>#</th><th>Patient</th><th>Doctor</th><th>Department</th><th>Date</th><th>Time</th><th>Type</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={a.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{a.patient}</td>
                  <td>{a.doctor}</td>
                  <td>{a.department}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td><span className="badge badge-purple">{a.type}</span></td>
                  <td><span className={`badge ${statusColor(a.status)}`}>{a.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon icon-action" onClick={() => { setForm({ ...a }); setSelected(a); setErrors({}); setModal('edit'); }}><Edit2 size={15} /></button>
                      <button className="btn-icon icon-action danger" onClick={() => handleDelete(a.id)}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No appointments found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'add' ? 'Book Appointment' : 'Edit Appointment'} size="lg">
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
            <label className="form-label">Doctor *</label>
            <select className={`form-control ${errors.doctor ? 'error' : ''}`} value={form.doctor} onChange={set('doctor')}>
              <option value="">Select doctor</option>
              {doctors.map(d => <option key={d.id}>{d.name}</option>)}
            </select>
            {errors.doctor && <span className="form-error">{errors.doctor}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-control" value={form.department} onChange={set('department')}>
              <option value="">Select department</option>
              {[...new Set(doctors.map(d => d.department).filter(Boolean))].map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Type</label>
            <select className="form-control" value={form.type} onChange={set('type')}>
              {['Consultation','Follow-up','Check-up','Emergency'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date *</label>
            <input className={`form-control ${errors.date ? 'error' : ''}`} type="date" value={form.date} onChange={set('date')} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Time *</label>
            <input className={`form-control ${errors.time ? 'error' : ''}`} type="time" value={form.time} onChange={set('time')} />
            {errors.time && <span className="form-error">{errors.time}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={set('status')}>
              {['Pending','Confirmed','Cancelled','Completed'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        {/* AppointmentCard preview with props */}
        {form.patient && form.doctor && (
          <div style={{ margin: '12px 0', padding: 10, background: 'var(--bg)', borderRadius: 8, fontSize: 13 }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Preview:</p>
            <AppointmentCard patientName={form.patient} doctorName={form.doctor} appointmentDate={form.date || '—'} status={form.status} />
          </div>
        )}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>{modal === 'add' ? 'Book' : 'Save'}</button>
        </div>
      </Modal>
    </div>
  );
}
