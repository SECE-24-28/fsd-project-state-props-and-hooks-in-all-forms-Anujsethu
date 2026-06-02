import React, { useState } from 'react';
import { Search, Star, Phone, Mail, Users, Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';
import { useHospital } from '../context/HospitalContext';
import toast from 'react-hot-toast';
import './Doctors.css';

const statusColor = s => s === 'Available' ? 'badge-success' : s === 'Busy' ? 'badge-warning' : 'badge-danger';

const empty = { name: '', specialization: '', department: '', experience: '', phone: '', email: '', status: 'Available', schedule: 'Mon-Fri', avatar: '', color: '#0EA5E9' };

// DoctorCard component — demonstrates props usage
function DoctorCard({ doctorName, specialization, experience, status, color, avatar, patients: pts, rating, schedule, onView, onEdit, onDelete }) {
  return (
    <div className="doctor-card card">
      <div className="doctor-card-top">
        <div className="doctor-avatar" style={{ background: color + '20', color }}>{avatar || doctorName.slice(0, 2).toUpperCase()}</div>
        <span className={`badge ${statusColor(status)}`}>{status}</span>
      </div>
      <h3 className="doctor-name">{doctorName}</h3>
      <p className="doctor-spec">{specialization}</p>
      <div className="doctor-stats">
        <div className="doc-stat"><Users size={14} /><span>{pts} patients</span></div>
        <div className="doc-stat"><Star size={14} style={{ color: '#F59E0B' }} /><span>{rating}</span></div>
      </div>
      <div className="divider" />
      <div className="doctor-meta">
        <span>{experience} yrs exp</span>
        <span>{schedule}</span>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
        <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={onView}>View</button>
        <button className="btn-icon icon-action" onClick={onEdit} title="Edit"><Edit2 size={14} /></button>
        <button className="btn-icon icon-action danger" onClick={onDelete} title="Delete"><Trash2 size={14} /></button>
      </div>
    </div>
  );
}

export default function Doctors() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useHospital();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null); // 'view' | 'add' | 'edit'
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const specializations = ['All', ...new Set(doctors.map(d => d.specialization))];

  const filtered = doctors.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || d.specialization === filter;
    return matchSearch && matchFilter;
  });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.specialization.trim()) e.specialization = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Invalid email';
    if (form.experience && (isNaN(form.experience) || form.experience < 0)) e.experience = 'Invalid number';
    return e;
  };

  const openAdd = () => { setForm(empty); setErrors({}); setModal('add'); };
  const openEdit = d => { setForm({ ...d }); setErrors({}); setSelected(d); setModal('edit'); };
  const openView = d => { setSelected(d); setModal('view'); };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, experience: Number(form.experience), avatar: form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() };
    if (modal === 'add') {
      addDoctor(payload);
      toast.success('Doctor added');
    } else {
      updateDoctor({ ...payload, id: selected.id });
      toast.success('Doctor updated');
    }
    setModal(null);
  };

  const handleDelete = id => { deleteDoctor(id); toast.success('Doctor removed'); };
  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Doctors</h2>
          <p className="page-subtitle">{doctors.length} doctors on staff</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Doctor</button>
      </div>

      {/* Filters */}
      <div className="doctor-filters card" style={{ marginBottom: 20 }}>
        <div className="filter-search">
          <Search size={16} style={{ color: 'var(--text-muted)' }} />
          <input className="filter-input" placeholder="Search doctors..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-tabs">
          {specializations.map(s => (
            <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      {/* DoctorCard components — each receives props */}
      <div className="doctors-grid">
        {filtered.map(doc => (
          <DoctorCard
            key={doc.id}
            doctorName={doc.name}
            specialization={doc.specialization}
            experience={doc.experience}
            status={doc.status}
            color={doc.color || '#0EA5E9'}
            avatar={doc.avatar}
            patients={doc.patients || 0}
            rating={doc.rating || 5.0}
            schedule={doc.schedule}
            onView={() => openView(doc)}
            onEdit={() => openEdit(doc)}
            onDelete={() => handleDelete(doc.id)}
          />
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'add' ? 'Add Doctor' : 'Edit Doctor'} size="lg">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={set('name')} placeholder="Dr. John Doe" />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Specialization *</label>
            <input className={`form-control ${errors.specialization ? 'error' : ''}`} value={form.specialization} onChange={set('specialization')} placeholder="Cardiologist" />
            {errors.specialization && <span className="form-error">{errors.specialization}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <input className="form-control" value={form.department} onChange={set('department')} placeholder="Cardiology" />
          </div>
          <div className="form-group">
            <label className="form-label">Experience (years)</label>
            <input className={`form-control ${errors.experience ? 'error' : ''}`} type="number" value={form.experience} onChange={set('experience')} placeholder="5" />
            {errors.experience && <span className="form-error">{errors.experience}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Phone *</label>
            <input className={`form-control ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={set('phone')} placeholder="555-0200" />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className={`form-control ${errors.email ? 'error' : ''}`} type="email" value={form.email} onChange={set('email')} placeholder="doctor@hospital.com" />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Schedule</label>
            <input className="form-control" value={form.schedule} onChange={set('schedule')} placeholder="Mon-Fri" />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={set('status')}>
              <option>Available</option><option>Busy</option><option>Off Duty</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Color</label>
            <input className="form-control" type="color" value={form.color} onChange={set('color')} style={{ height: 40, padding: 4 }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>{modal === 'add' ? 'Add Doctor' : 'Save Changes'}</button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal isOpen={modal === 'view'} onClose={() => setModal(null)} title="Doctor Profile" size="md">
        {selected && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div className="doctor-avatar" style={{ background: (selected.color || '#0EA5E9') + '20', color: selected.color || '#0EA5E9', width: 64, height: 64, fontSize: 22 }}>{selected.avatar}</div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{selected.name}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{selected.specialization} · {selected.department}</p>
                <span className={`badge ${statusColor(selected.status)}`} style={{ marginTop: 4 }}>{selected.status}</span>
              </div>
            </div>
            <div className="detail-grid">
              {[['Experience', `${selected.experience} years`], ['Patients', selected.patients], ['Rating', `⭐ ${selected.rating}`], ['Schedule', selected.schedule]].map(([k, v]) => (
                <div key={k} className="detail-item">
                  <p className="detail-label">{k}</p>
                  <p className="detail-value">{v}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}><Phone size={14} style={{ color: 'var(--text-muted)' }} />{selected.phone}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}><Mail size={14} style={{ color: 'var(--text-muted)' }} />{selected.email}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
