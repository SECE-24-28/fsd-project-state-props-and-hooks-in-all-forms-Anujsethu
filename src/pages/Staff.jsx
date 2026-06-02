import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import { useHospital } from '../context/HospitalContext';
import toast from 'react-hot-toast';

const statusColor = s => s === 'Active' ? 'badge-success' : s === 'On Leave' ? 'badge-warning' : 'badge-danger';
const empty = { name: '', role: '', department: '', phone: '', status: 'Active', shift: 'Morning', joined: '' };

export default function Staff() {
  const { staff, addStaff, updateStaff, deleteStaff } = useHospital();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'add' | 'edit'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.role.trim()) e.role = 'Required';
    if (!form.department.trim()) e.department = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    return e;
  };

  const openAdd = () => { setForm({ ...empty, joined: new Date().toISOString().split('T')[0] }); setErrors({}); setModal('add'); };
  const openEdit = s => { setForm({ ...s }); setErrors({}); setSelected(s); setModal('edit'); };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (modal === 'add') {
      addStaff(form);
      toast.success('Staff member added');
    } else {
      updateStaff({ ...form, id: selected.id });
      toast.success('Staff updated');
    }
    setModal(null);
  };

  const handleDelete = id => { deleteStaff(id); toast.success('Staff removed'); };
  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Staff Management</h2>
          <p className="page-subtitle">{staff.length} staff members</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Staff</button>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search staff..." />
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>#</th><th>Name</th><th>Role</th><th>Department</th><th>Phone</th><th>Shift</th><th>Joined</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ background: '#8B5CF620', color: '#8B5CF6' }}>{s.name[0]}</div>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                    </div>
                  </td>
                  <td>{s.role}</td>
                  <td>{s.department}</td>
                  <td>{s.phone}</td>
                  <td><span className="badge badge-primary">{s.shift}</span></td>
                  <td>{s.joined}</td>
                  <td><span className={`badge ${statusColor(s.status)}`}>{s.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon icon-action" onClick={() => openEdit(s)}><Edit2 size={15} /></button>
                      <button className="btn-icon icon-action danger" onClick={() => handleDelete(s.id)}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No staff found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'add' ? 'Add Staff Member' : 'Edit Staff Member'} size="lg">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={set('name')} placeholder="Jane Doe" />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Role *</label>
            <input className={`form-control ${errors.role ? 'error' : ''}`} value={form.role} onChange={set('role')} placeholder="Nurse, Technician..." />
            {errors.role && <span className="form-error">{errors.role}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Department *</label>
            <input className={`form-control ${errors.department ? 'error' : ''}`} value={form.department} onChange={set('department')} placeholder="Cardiology" />
            {errors.department && <span className="form-error">{errors.department}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Phone *</label>
            <input className={`form-control ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={set('phone')} placeholder="555-0300" />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Shift</label>
            <select className="form-control" value={form.shift} onChange={set('shift')}>
              <option>Morning</option><option>Evening</option><option>Night</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={set('status')}>
              <option>Active</option><option>On Leave</option><option>Inactive</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Joining Date</label>
            <input className="form-control" type="date" value={form.joined} onChange={set('joined')} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>{modal === 'add' ? 'Add Staff' : 'Save Changes'}</button>
        </div>
      </Modal>
    </div>
  );
}
