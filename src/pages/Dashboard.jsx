import React from 'react';
import { Users, Stethoscope, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import DashboardCard from '../components/DashboardCard';
import { useHospital } from '../context/HospitalContext';
import data from '../data/data.json';
import './Dashboard.css';

const activities = [
  { icon: '👤', text: 'New patient Alice Johnson registered', time: '5 min ago', color: '#0EA5E9' },
  { icon: '📅', text: 'Appointment confirmed for Bob Martinez', time: '12 min ago', color: '#22C55E' },
  { icon: '💊', text: 'Prescription issued by Dr. Smith', time: '28 min ago', color: '#8B5CF6' },
  { icon: '💳', text: 'Invoice INV-005 paid — $7,800', time: '1 hr ago', color: '#F59E0B' },
  { icon: '🚨', text: 'Critical alert: Eva Green — Cardiac', time: '2 hr ago', color: '#EF4444' },
];

export default function Dashboard() {
  const { patients, doctors, appointments, billing } = useHospital();

  const totalRevenue = billing.reduce((s, b) => s + b.amount, 0);
  const todayAppts = appointments.filter(a => a.status !== 'Completed');
  const pending = appointments.filter(a => a.status === 'Pending').length;

  // Session info
  const loginTime = sessionStorage.getItem('hms_login_time');
  const sessionRole = sessionStorage.getItem('hms_session_role');

  const stats = [
    { title: 'Total Patients', value: patients.length.toLocaleString(), subtitle: `${patients.filter(p => p.status === 'Active').length} active`, icon: Users, color: '#0EA5E9', trend: 12 },
    { title: 'Total Doctors', value: doctors.length.toLocaleString(), subtitle: `${doctors.filter(d => d.status === 'Available').length} available now`, icon: Stethoscope, color: '#8B5CF6', trend: 4 },
    { title: "Today's Appointments", value: todayAppts.length.toString(), subtitle: `${pending} pending confirmation`, icon: Calendar, color: '#22C55E', trend: 8 },
    { title: 'Total Revenue', value: `$${(totalRevenue / 1000).toFixed(0)}K`, subtitle: `${billing.filter(b => b.status === 'Paid').length} invoices paid`, icon: DollarSign, color: '#F59E0B', trend: 5 },
  ];

  const upcoming = appointments.filter(a => a.status !== 'Completed').slice(0, 5);

  return (
    <div className="dashboard">
      {/* Session info bar */}
      {loginTime && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, display: 'flex', gap: 16 }}>
          <span>🟢 Session active · Role: <strong>{sessionRole}</strong></span>
          <span>Login time: {new Date(loginTime).toLocaleTimeString()}</span>
        </div>
      )}

      {/* Stats — DashboardCard receives props: title, value, subtitle, icon, color, trend */}
      <div className="stats-grid">
        {stats.map(s => <DashboardCard key={s.title} {...s} />)}
      </div>

      {/* Charts row */}
      <div className="charts-row">
        <div className="card chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue Overview</h3>
              <p className="chart-sub">Revenue vs Expenses (last 6 months)</p>
            </div>
            <span className="badge badge-success"><TrendingUp size={12} /> +8.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data.revenueChart}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#0EA5E9" strokeWidth={2} fill="url(#rev)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#exp)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Patient Statistics</h3>
              <p className="chart-sub">New vs Discharged (last 6 months)</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.patientChart} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="new" fill="#0EA5E9" radius={[4,4,0,0]} name="New Patients" />
              <Bar dataKey="discharged" fill="#22C55E" radius={[4,4,0,0]} name="Discharged" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className="bottom-row">
        <div className="card">
          <div className="chart-header" style={{ marginBottom: 16 }}>
            <h3 className="chart-title">Upcoming Appointments</h3>
            <span className="badge badge-primary">{upcoming.length} pending</span>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Patient</th><th>Doctor</th><th>Time</th><th>Type</th><th>Status</th></tr>
              </thead>
              <tbody>
                {upcoming.map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.patient}</strong></td>
                    <td>{a.doctor}</td>
                    <td><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} />{a.time}</span></td>
                    <td>{a.type}</td>
                    <td>
                      <span className={`badge ${a.status === 'Confirmed' ? 'badge-success' : a.status === 'Pending' ? 'badge-warning' : 'badge-danger'}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card activity-card">
          <h3 className="chart-title" style={{ marginBottom: 16 }}>Recent Activity</h3>
          <div className="activity-list">
            {activities.map((a, i) => (
              <div key={i} className="activity-item">
                <div className="activity-icon" style={{ background: a.color + '20', color: a.color }}>{a.icon}</div>
                <div className="activity-info">
                  <p className="activity-text">{a.text}</p>
                  <p className="activity-time">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="card quick-actions">
        <h3 className="chart-title" style={{ marginBottom: 16 }}>Quick Actions</h3>
        <div className="qa-grid">
          {[
            { label: 'Add Patient', icon: '👤', color: '#0EA5E9' },
            { label: 'Book Appointment', icon: '📅', color: '#22C55E' },
            { label: 'Add Doctor', icon: '🩺', color: '#8B5CF6' },
            { label: 'Generate Invoice', icon: '💳', color: '#F59E0B' },
            { label: 'View Reports', icon: '📊', color: '#EF4444' },
            { label: 'Send Notification', icon: '🔔', color: '#EC4899' },
          ].map(q => (
            <button key={q.label} className="qa-btn" style={{ '--qa-color': q.color }}>
              <span className="qa-icon" style={{ background: q.color + '20' }}>{q.icon}</span>
              <span>{q.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
