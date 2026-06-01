import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import data from '../data/data.json';
import toast from 'react-hot-toast';

const statusColor = s => s === 'Active' ? 'badge-success' : s === 'On Leave' ? 'badge-warning' : 'badge-danger';

export default function Staff() {
  const [staff, setStaff] = useState(data.staff);
  const [search, setSearch] = useState('');

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Staff Management</h2>
          <p className="page-subtitle">{staff.length} staff members</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.success('Add staff form coming soon!')}><Plus size={16} /> Add Staff</button>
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
                      <button className="btn-icon icon-action" onClick={() => toast.success('Edit coming soon!')}><Edit2 size={15} /></button>
                      <button className="btn-icon icon-action danger" onClick={() => { setStaff(st => st.filter(x => x.id !== s.id)); toast.success('Staff removed'); }}><Trash2 size={15} /></button>
                    </div>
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
