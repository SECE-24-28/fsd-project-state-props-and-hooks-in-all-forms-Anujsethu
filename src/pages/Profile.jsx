import React, { useState } from 'react';
import { Camera, Save } from 'lucide-react';
import { useAuth } from '../context/AppContext';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || 'Admin User', email: user?.email || 'admin@hospital.com', phone: '555-0001', role: user?.role || 'Administrator', department: 'Administration', bio: 'Hospital administrator with 10+ years of experience in healthcare management.' });

  const set = f => e => setForm(v => ({ ...v, [f]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">My Profile</h2>
          <p className="page-subtitle">Manage your personal information</p>
        </div>
      </div>

      <div className="profile-layout">
        {/* Avatar card */}
        <div className="card profile-avatar-card">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">{user?.avatar || 'AU'}</div>
            <button className="avatar-edit-btn"><Camera size={16} /></button>
          </div>
          <h3 className="profile-name">{form.name}</h3>
          <p className="profile-role">{form.role}</p>
          <p className="profile-dept">{form.department}</p>
          <div className="divider" />
          <div className="profile-stats">
            {[['Patients', '1,284'], ['Appointments', '34'], ['Years', '10+']].map(([l, v]) => (
              <div key={l} className="profile-stat">
                <p className="profile-stat-val">{v}</p>
                <p className="profile-stat-label">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Edit form */}
        <div className="card profile-form-card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Personal Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-control" value={form.name} onChange={set('name')} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" value={form.email} onChange={set('email')} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-control" value={form.phone} onChange={set('phone')} />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <input className="form-control" value={form.role} readOnly style={{ opacity: 0.7 }} />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-control" value={form.department} onChange={set('department')} />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: 4 }}>
            <label className="form-label">Bio</label>
            <textarea className="form-control" rows={3} value={form.bio} onChange={set('bio')} style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button className="btn btn-primary" onClick={() => toast.success('Profile updated!')}><Save size={16} /> Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
