import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AppContext';
import { Eye, EyeOff, Stethoscope, ShieldCheck, User } from 'lucide-react';
import './Auth.css';

export default function Signup() {
  const [role, setRole] = useState('patient');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', phone: '', age: '', gender: 'Male', blood: 'A+', adminCode: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (role === 'admin' && form.adminCode !== 'HMS2024') e.adminCode = 'Invalid admin code (use HMS2024)';
    return e;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const result = login(form.email, form.password, role);
    if (result.success) navigate(role === 'admin' ? '/dashboard' : '/my-dashboard');
  };

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 480 }}>
        <div className="auth-brand">
          <div className="auth-brand-icon"><Stethoscope size={28} /></div>
          <h1 className="auth-brand-name">HospitalMS</h1>
        </div>

        {/* Role tabs */}
        <div className="role-tabs">
          <button className={`role-tab ${role === 'patient' ? 'active' : ''}`} onClick={() => { setRole('patient'); setErrors({}); }}>
            <User size={16} /> Patient
          </button>
          <button className={`role-tab ${role === 'admin' ? 'active' : ''}`} onClick={() => { setRole('admin'); setErrors({}); }}>
            <ShieldCheck size={16} /> Admin / Staff
          </button>
        </div>

        <h2 className="auth-title">Create {role === 'admin' ? 'Staff' : 'Patient'} Account</h2>
        <p className="auth-subtitle">Fill in your details to register</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-grid" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className={`form-control ${errors.name ? 'error' : ''}`} placeholder="John Doe" value={form.name} onChange={set('name')} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className={`form-control ${errors.email ? 'error' : ''}`} type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-control" placeholder="555-0000" value={form.phone} onChange={set('phone')} />
            </div>
            {role === 'patient' && (
              <>
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input className="form-control" type="number" placeholder="25" value={form.age} onChange={set('age')} />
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
              </>
            )}
            {role === 'admin' && (
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Admin Access Code *</label>
                <input className={`form-control ${errors.adminCode ? 'error' : ''}`} placeholder="Enter admin code" value={form.adminCode} onChange={set('adminCode')} />
                {errors.adminCode && <span className="form-error">{errors.adminCode}</span>}
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Demo code: HMS2024</span>
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="pw-wrap">
                <input className={`form-control ${errors.password ? 'error' : ''}`} type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={set('password')} />
                <button type="button" className="pw-toggle" onClick={() => setShowPw(s => !s)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input className={`form-control ${errors.confirm ? 'error' : ''}`} type="password" placeholder="••••••••" value={form.confirm} onChange={set('confirm')} />
              {errors.confirm && <span className="form-error">{errors.confirm}</span>}
            </div>
          </div>
          <button type="submit" className="btn btn-primary auth-submit" style={{ marginTop: 8 }}>Create Account</button>
        </form>

        <p className="auth-footer">Already have an account? <Link to="/login" className="auth-link">Sign in</Link></p>
      </div>
    </div>
  );
}
