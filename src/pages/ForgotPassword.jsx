import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ArrowLeft } from 'lucide-react';
import './Auth.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { setError('Enter a valid email'); return; }
    setSent(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon"><Stethoscope size={28} /></div>
          <h1 className="auth-brand-name">HospitalMS</h1>
        </div>

        {sent ? (
          <div className="auth-success">
            <div className="success-icon">✉️</div>
            <h2 className="auth-title">Check your email</h2>
            <p className="auth-subtitle">We sent a password reset link to <strong>{email}</strong></p>
            <Link to="/login" className="btn btn-primary auth-submit" style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>Back to Login</Link>
          </div>
        ) : (
          <>
            <h2 className="auth-title">Forgot password?</h2>
            <p className="auth-subtitle">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className={`form-control ${error ? 'error' : ''}`} type="email" placeholder="you@hospital.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
                {error && <span className="form-error">{error}</span>}
              </div>
              <button type="submit" className="btn btn-primary auth-submit">Send Reset Link</button>
            </form>
            <p className="auth-footer"><Link to="/login" className="auth-link" style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'center' }}><ArrowLeft size={14} /> Back to Login</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
