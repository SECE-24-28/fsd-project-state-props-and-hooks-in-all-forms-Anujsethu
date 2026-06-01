import React from 'react';
import { Calendar, FileText, CreditCard, Pill, Bell, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AppContext';
import { Link } from 'react-router-dom';
import data from '../data/data.json';
import './PatientDashboard.css';

export default function PatientDashboard() {
  const { user } = useAuth();

  // Filter data relevant to this patient (demo: use Alice Johnson's data)
  const myAppointments = data.appointments.filter(a => a.patient === 'Alice Johnson');
  const upcoming = myAppointments.filter(a => a.status !== 'Completed' && a.status !== 'Cancelled');
  const myBills = data.billing.filter(b => b.patient === 'Alice Johnson');
  const unpaidBills = myBills.filter(b => b.status !== 'Paid');
  const myNotifs = data.notifications.filter(n => !n.read);

  const quickLinks = [
    { to: '/my-appointments', icon: Calendar, label: 'Book Appointment', color: '#0EA5E9' },
    { to: '/my-records', icon: FileText, label: 'Medical Records', color: '#8B5CF6' },
    { to: '/my-prescriptions', icon: Pill, label: 'Prescriptions', color: '#22C55E' },
    { to: '/my-billing', icon: CreditCard, label: 'Pay Bills', color: '#F59E0B' },
  ];

  return (
    <div className="patient-dashboard">
      {/* Welcome banner */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
          <p>Here's a summary of your health activity</p>
        </div>
        <div className="patient-id-badge">
          <span>Patient ID</span>
          <strong>{user?.patientId || 'P-001'}</strong>
        </div>
      </div>

      {/* Stats */}
      <div className="patient-stats">
        {[
          { label: 'Upcoming Appointments', value: upcoming.length, icon: Calendar, color: '#0EA5E9', to: '/my-appointments' },
          { label: 'Pending Bills', value: unpaidBills.length, icon: CreditCard, color: '#F59E0B', to: '/my-billing' },
          { label: 'Unread Notifications', value: myNotifs.length, icon: Bell, color: '#EF4444', to: '/notifications' },
          { label: 'Active Prescriptions', value: 2, icon: Pill, color: '#22C55E', to: '/my-prescriptions' },
        ].map(s => (
          <Link key={s.label} to={s.to} className="patient-stat-card card">
            <div className="pstat-icon" style={{ background: s.color + '20', color: s.color }}><s.icon size={20} /></div>
            <p className="pstat-value">{s.value}</p>
            <p className="pstat-label">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="card">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-links">
          {quickLinks.map(q => (
            <Link key={q.to} to={q.to} className="quick-link" style={{ '--ql-color': q.color }}>
              <div className="ql-icon" style={{ background: q.color + '20', color: q.color }}><q.icon size={22} /></div>
              <span>{q.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="patient-bottom">
        {/* Upcoming appointments */}
        <div className="card">
          <h3 className="section-title">Upcoming Appointments</h3>
          {upcoming.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 13, padding: '16px 0' }}>No upcoming appointments</p>
          ) : (
            <div className="appt-list">
              {upcoming.map(a => (
                <div key={a.id} className="appt-item">
                  <div className="appt-icon"><Calendar size={16} /></div>
                  <div className="appt-info">
                    <p className="appt-doctor">{a.doctor}</p>
                    <p className="appt-dept">{a.department} · {a.type}</p>
                    <p className="appt-time"><Clock size={12} /> {a.date} at {a.time}</p>
                  </div>
                  <span className={`badge ${a.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`}>{a.status}</span>
                </div>
              ))}
            </div>
          )}
          <Link to="/my-appointments" className="btn btn-secondary btn-sm" style={{ marginTop: 12 }}>View All</Link>
        </div>

        {/* Health info */}
        <div className="card">
          <h3 className="section-title">My Health Info</h3>
          <div className="health-info">
            {[
              ['Assigned Doctor', user?.doctor || 'Dr. James Smith'],
              ['Condition', user?.condition || 'Hypertension'],
              ['Blood Group', user?.blood || 'A+'],
              ['Age', user?.age || 34],
              ['Gender', user?.gender || 'Female'],
              ['Phone', user?.phone || '555-0101'],
            ].map(([k, v]) => (
              <div key={k} className="health-item">
                <p className="health-label">{k}</p>
                <p className="health-value">{v}</p>
              </div>
            ))}
          </div>
          <Link to="/profile" className="btn btn-secondary btn-sm" style={{ marginTop: 16 }}>Edit Profile</Link>
        </div>
      </div>
    </div>
  );
}
