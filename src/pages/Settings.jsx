import React, { useState } from 'react';
import { useTheme } from '../context/AppContext';
import { Save, Sun, Moon, Shield, Bell, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import './Settings.css';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState({ current: '', newPw: '', confirm: '' });
  const [notifSettings, setNotifSettings] = useState({ appointments: true, billing: true, alerts: true, staff: false });

  const handlePwSave = () => {
    if (!pw.current || !pw.newPw || !pw.confirm) { toast.error('Fill all fields'); return; }
    if (pw.newPw !== pw.confirm) { toast.error('Passwords do not match'); return; }
    if (pw.newPw.length < 6) { toast.error('Minimum 6 characters'); return; }
    toast.success('Password changed successfully');
    setPw({ current: '', newPw: '', confirm: '' });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="page-subtitle">Manage your preferences and security</p>
        </div>
      </div>

      <div className="settings-layout">
        {/* Theme */}
        <div className="card settings-section">
          <div className="settings-section-header">
            <Sun size={18} style={{ color: '#F59E0B' }} />
            <h3>Appearance</h3>
          </div>
          <p className="settings-desc">Choose your preferred color theme</p>
          <div className="theme-options">
            {['light', 'dark'].map(t => (
              <button key={t} className={`theme-option ${theme === t ? 'active' : ''}`} onClick={() => theme !== t && toggleTheme()}>
                {t === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                <span>{t === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
                {theme === t && <span className="theme-check">✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="card settings-section">
          <div className="settings-section-header">
            <Bell size={18} style={{ color: '#0EA5E9' }} />
            <h3>Notifications</h3>
          </div>
          <p className="settings-desc">Control which notifications you receive</p>
          <div className="toggle-list">
            {Object.entries(notifSettings).map(([key, val]) => (
              <div key={key} className="toggle-item">
                <div>
                  <p className="toggle-label">{key.charAt(0).toUpperCase() + key.slice(1)} Notifications</p>
                  <p className="toggle-sub">Receive alerts for {key}</p>
                </div>
                <button className={`toggle-btn ${val ? 'on' : ''}`} onClick={() => setNotifSettings(s => ({ ...s, [key]: !s[key] }))}>
                  <span className="toggle-thumb" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Password */}
        <div className="card settings-section">
          <div className="settings-section-header">
            <Shield size={18} style={{ color: '#22C55E' }} />
            <h3>Change Password</h3>
          </div>
          <p className="settings-desc">Update your account password</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
            {[['current', 'Current Password'], ['newPw', 'New Password'], ['confirm', 'Confirm New Password']].map(([f, label]) => (
              <div key={f} className="form-group">
                <label className="form-label">{label}</label>
                <div className="pw-wrap" style={{ position: 'relative' }}>
                  <input className="form-control" type={showPw ? 'text' : 'password'} value={pw[f]} onChange={e => setPw(p => ({ ...p, [f]: e.target.value }))} placeholder="••••••••" style={{ paddingRight: 40 }} />
                  {f === 'newPw' && (
                    <button type="button" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} onClick={() => setShowPw(s => !s)}>
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={handlePwSave}><Save size={16} /> Update Password</button>
          </div>
        </div>

        {/* Security */}
        <div className="card settings-section">
          <div className="settings-section-header">
            <Shield size={18} style={{ color: '#8B5CF6' }} />
            <h3>Security Settings</h3>
          </div>
          <div className="toggle-list">
            {[['Two-Factor Authentication', 'Add extra security to your account', true], ['Login Alerts', 'Get notified of new logins', true], ['Session Timeout', 'Auto logout after 30 min inactivity', false]].map(([l, s, v]) => (
              <div key={l} className="toggle-item">
                <div>
                  <p className="toggle-label">{l}</p>
                  <p className="toggle-sub">{s}</p>
                </div>
                <button className={`toggle-btn ${v ? 'on' : ''}`} onClick={() => toast.success('Setting updated')}>
                  <span className="toggle-thumb" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
