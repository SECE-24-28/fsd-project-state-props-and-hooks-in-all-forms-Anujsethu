import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { useHospital } from '../context/HospitalContext';
import toast from 'react-hot-toast';
import './Patients.css';

const empty = { name: '', age: '', gender: 'Male', phone: '', email: '', blood: 'A+', doctor: '', condition: '', status: 'Active' };

// PatientCard component — demonstrates props usage
function PatientCard({ patientName, patientId, age, disease, status }) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
      <strong>{patientName}</strong> · ID: {patientId} · Age: {age} · {disease} · <span>{status}</span>
    </div>
  );
}

export default function Patients() {
  const { patients, addPatient, updatePatient, deletePatient, doctors } = useHospital();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'add' | 'edit' | 'view'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.condition.toLowerCase().includes(search.toLowerCase()) ||
    p.doctor.toLowerCase().includes(search.toLowerCase())
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.age || form.age < 1) e.age = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (form.phone && !/^\d{3}-?\d{4,7}$/.test(form.phone.trim())) e.phone = 'Invalid phone format';
    return e;
  };

  const openAdd = () => { setForm(empty); setErrors({}); setModal('add'); };
  const openEdit = p => { setForm({ ...p }); setErrors({}); setSelected(p); setModal('edit'); };
  const openView = p => { setSelected(p); setModal('view'); };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (modal === 'add') {
      addPatient(form);
      toast.success('Patient added successfully');
    } else {
      updatePatient({ ...form, id: selected.id });
      toast.success('Patient updated successfully');
    }
    setModal(null);
  };

  const handleDelete = id => {
    deletePatient(id);
    toast.success('Patient removed');
  };

  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));
  const statusColor = s => s === 'Active' ? 'badge-success' : s === 'Critical' ? 'badge-danger' : 'badge-warning';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Patients</h2>
          <p className="page-subtitle">{patients.length} total patients registered</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Patient</button>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search patients..." />
          <select className="form-control" style={{ width: 'auto' }}>
            <option>All Status</option>
            <option>Active</option>
            <option>Discharged</option>
            <option>Critical</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th><th>Patient</th><th>Age / Gender</th><th>Blood</th>
                <th>Doctor</th><th>Condition</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ background: '#0EA5E920', color: '#0EA5E9' }}>{p.name[0]}</div>
                      <div>
                        <p style={{ fontWeight: 600 }}>{p.name}</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{p.age} / {p.gender}</td>
                  <td><span className="badge badge-primary">{p.blood}</span></td>
                  <td>{p.doctor}</td>
                  <td>{p.condition}</td>
                  <td><span className={`badge ${statusColor(p.status)}`}>{p.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon icon-action" onClick={() => openView(p)} title="View"><Eye size={15} /></button>
                      <button className="btn-icon icon-action" onClick={() => openEdit(p)} title="Edit"><Edit2 size={15} /></button>
                      <button className="btn-icon icon-action danger" onClick={() => handleDelete(p.id)} title="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No patients found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'add' ? 'Add New Patient' : 'Edit Patient'} size="lg">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={set('name')} placeholder="Patient name" />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Age *</label>
            <input className={`form-control ${errors.age ? 'error' : ''}`} type="number" value={form.age} onChange={set('age')} placeholder="Age" />
            {errors.age && <span className="form-error">{errors.age}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Gender</label>
            <select className="form-control" value={form.gender} onChange={set('gender')}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Blood Group</label>
            <select className="form-control" value={form.blood} onChange={set('blood')}>
              {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Phone *</label>
            <input className={`form-control ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={set('phone')} placeholder="555-0000" />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={form.email} onChange={set('email')} placeholder="patient@email.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Assigned Doctor</label>
            <select className="form-control" value={form.doctor} onChange={set('doctor')}>
              <option value="">Select doctor</option>
              {doctors.map(d => <option key={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Condition</label>
            <input className="form-control" value={form.condition} onChange={set('condition')} placeholder="Diagnosis" />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={set('status')}>
              <option>Active</option><option>Discharged</option><option>Critical</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {modal === 'add' ? 'Add Patient' : 'Save Changes'}
          </button>
        </div>
      </Modal>

      {/* View Modal — PatientCard used with props */}
      <Modal isOpen={modal === 'view'} onClose={() => setModal(null)} title="Patient Details">
        {selected && (
          <div className="patient-detail">
            <div className="patient-detail-header">
              <div className="avatar" style={{ width: 56, height: 56, fontSize: 22, background: '#0EA5E920', color: '#0EA5E9' }}>{selected.name[0]}</div>
              <div>
                <h3>{selected.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{selected.email}</p>
                <span className={`badge ${statusColor(selected.status)}`}>{selected.status}</span>
              </div>
            </div>
            {/* PatientCard component with props */}
            <PatientCard
              patientName={selected.name}
              patientId={selected.id}
              age={selected.age}
              disease={selected.condition}
              status={selected.status}
            />
            <div className="detail-grid" style={{ marginTop: 12 }}>
              {[['Age', selected.age], ['Gender', selected.gender], ['Blood Group', selected.blood], ['Phone', selected.phone], ['Doctor', selected.doctor], ['Condition', selected.condition], ['Admitted', selected.date]].map(([k, v]) => (
                <div key={k} className="detail-item">
                  <p className="detail-label">{k}</p>
                  <p className="detail-value">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
