import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AppContext';
import { Eye, EyeOff, Stethoscope, ShieldCheck, User } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const [role, setRole] = useState('patient'); // 'admin' | 'patient'
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    return e;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = login(form.email, form.password, role);
    if (result.success) {
      navigate(result.role === 'admin' ? '/dashboard' : '/my-dashboard');
    } else {
      setErrors({ email: 'Invalid credentials. Try demo accounts below.' });
    }
    setLoading(false);
  };

  const set = field => e => { setForm(f => ({ ...f, [field]: e.target.value })); setErrors({}); };

  const fillDemo = (r) => {
    setRole(r);
    setForm(r === 'admin'
      ? { email: 'admin@hospital.com', password: 'admin123' }
      : { email: 'patient@email.com', password: 'patient123' }
    );
    setErrors({});
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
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

        <h2 className="auth-title">{role === 'admin' ? 'Admin Login' : 'Patient Login'}</h2>
        <p className="auth-subtitle">
          {role === 'admin' ? 'Access the hospital management panel' : 'View your appointments, records & more'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className={`form-control ${errors.email ? 'error' : ''}`}
              type="email"
              placeholder={role === 'admin' ? 'admin@hospital.com' : 'patient@email.com'}
              value={form.email}
              onChange={set('email')}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="pw-wrap">
              <input
                className={`form-control ${errors.password ? 'error' : ''}`}
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(s => !s)}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <div className="auth-row">
            <label className="auth-check"><input type="checkbox" /> Remember me</label>
            <Link to="/forgot" className="auth-link">Forgot password?</Link>
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="demo-box">
          <p className="demo-title">🔑 Demo Accounts</p>
          <div className="demo-accounts">
            <button className="demo-account" onClick={() => fillDemo('admin')}>
              <ShieldCheck size={14} style={{ color: '#0EA5E9' }} />
              <div>
                <p>Admin: admin@hospital.com</p>
                <p>Password: admin123</p>
              </div>
            </button>
            <button className="demo-account" onClick={() => fillDemo('patient')}>
              <User size={14} style={{ color: '#22C55E' }} />
              <div>
                <p>Patient: patient@email.com</p>
                <p>Password: patient123</p>
              </div>
            </button>
          </div>
        </div>

        <p className="auth-footer">Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link></p>
      </div>
    </div>
  );
}
