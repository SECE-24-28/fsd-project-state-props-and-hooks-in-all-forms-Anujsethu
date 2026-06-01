import React, { useState } from 'react';
import { Search, Star, Phone, Mail, Users } from 'lucide-react';
import Modal from '../components/Modal';
import data from '../data/data.json';
import './Doctors.css';

const statusColor = s => s === 'Available' ? 'badge-success' : s === 'Busy' ? 'badge-warning' : 'badge-danger';

export default function Doctors() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const specializations = ['All', ...new Set(data.doctors.map(d => d.specialization))];

  const filtered = data.doctors.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || d.specialization === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Doctors</h2>
          <p className="page-subtitle">{data.doctors.length} doctors on staff</p>
        </div>
      </div>

      {/* Filters */}
      <div className="doctor-filters card" style={{ marginBottom: 20 }}>
        <div className="filter-search">
          <Search size={16} style={{ color: 'var(--text-muted)' }} />
          <input className="filter-input" placeholder="Search doctors..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-tabs">
          {specializations.map(s => (
            <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      {/* Doctor cards */}
      <div className="doctors-grid">
        {filtered.map(doc => (
          <div key={doc.id} className="doctor-card card">
            <div className="doctor-card-top">
              <div className="doctor-avatar" style={{ background: doc.color + '20', color: doc.color }}>{doc.avatar}</div>
              <span className={`badge ${statusColor(doc.status)}`}>{doc.status}</span>
            </div>
            <h3 className="doctor-name">{doc.name}</h3>
            <p className="doctor-spec">{doc.specialization}</p>
            <p className="doctor-dept">{doc.department}</p>

            <div className="doctor-stats">
              <div className="doc-stat">
                <Users size={14} />
                <span>{doc.patients} patients</span>
              </div>
              <div className="doc-stat">
                <Star size={14} style={{ color: '#F59E0B' }} />
                <span>{doc.rating}</span>
              </div>
            </div>

            <div className="divider" />

            <div className="doctor-meta">
              <span>{doc.experience} yrs exp</span>
              <span>{doc.schedule}</span>
            </div>

            <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }} onClick={() => setSelected(doc)}>
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* Doctor profile modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Doctor Profile" size="md">
        {selected && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div className="doctor-avatar" style={{ background: selected.color + '20', color: selected.color, width: 64, height: 64, fontSize: 22 }}>{selected.avatar}</div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{selected.name}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{selected.specialization} · {selected.department}</p>
                <span className={`badge ${statusColor(selected.status)}`} style={{ marginTop: 4 }}>{selected.status}</span>
              </div>
            </div>
            <div className="detail-grid">
              {[['Experience', `${selected.experience} years`], ['Patients', selected.patients], ['Rating', `⭐ ${selected.rating}`], ['Schedule', selected.schedule]].map(([k, v]) => (
                <div key={k} className="detail-item">
                  <p className="detail-label">{k}</p>
                  <p className="detail-value">{v}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}><Phone size={14} style={{ color: 'var(--text-muted)' }} />{selected.phone}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}><Mail size={14} style={{ color: 'var(--text-muted)' }} />{selected.email}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
