import React from 'react';
import { Download, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import data from '../data/data.json';
import toast from 'react-hot-toast';
import './Reports.css';

const COLORS = ['#0EA5E9', '#22C55E', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899'];

const deptData = data.departments.map(d => ({ name: d.name, patients: d.patients, doctors: d.doctors }));

export default function Reports() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Reports & Analytics</h2>
          <p className="page-subtitle">Comprehensive hospital performance overview</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.success('Report downloaded!')}><Download size={16} /> Export Report</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        {[['Total Patients', '1,284', '+12%', '#0EA5E9'], ['Total Revenue', '$61K', '+8%', '#22C55E'], ['Appointments', '34', '+5%', '#8B5CF6'], ['Avg Rating', '4.78', '+0.2', '#F59E0B']].map(([l, v, t, c]) => (
          <div key={l} className="card">
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{l}</p>
            <p style={{ fontSize: 24, fontWeight: 700, color: c }}>{v}</p>
            <p style={{ fontSize: 12, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}><TrendingUp size={12} />{t} this month</p>
          </div>
        ))}
      </div>

      <div className="reports-grid">
        {/* Revenue chart */}
        <div className="card">
          <h3 className="chart-title" style={{ marginBottom: 16 }}>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.revenueChart} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <Bar dataKey="revenue" fill="#0EA5E9" radius={[4,4,0,0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#EF4444" radius={[4,4,0,0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Dept pie */}
        <div className="card">
          <h3 className="chart-title" style={{ marginBottom: 16 }}>Patients by Department</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={deptData} dataKey="patients" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                {deptData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Dept table */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <h3 className="chart-title" style={{ marginBottom: 16 }}>Department Performance</h3>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Department</th><th>Head</th><th>Doctors</th><th>Patients</th><th>Beds</th><th>Occupancy</th></tr></thead>
              <tbody>
                {data.departments.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 600 }}>{d.icon} {d.name}</td>
                    <td>{d.head}</td>
                    <td>{d.doctors}</td>
                    <td>{d.patients}</td>
                    <td>{d.beds}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min((d.patients/d.beds)*100,100)}%`, height: '100%', background: 'var(--primary)', borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 36 }}>{Math.round((d.patients/d.beds)*100)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
