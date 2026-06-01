import React from 'react';
import { Star, Phone, Mail, Calendar } from 'lucide-react';
import data from '../data/data.json';
import { useAuth } from '../context/AppContext';
import toast from 'react-hot-toast';

export default function MyDoctors() {
  const { user } = useAuth();
  // Show assigned doctor + all available doctors
  const myDoctor = data.doctors.find(d => d.name === (user?.doctor || 'Dr. James Smith'));
  const others = data.doctors.filter(d => d.name !== (user?.doctor || 'Dr. James Smith'));

  const DoctorCard = ({ doc, isPrimary }) => (
    <div className="card" style={{ position: 'relative' }}>
      {isPrimary && (
        <span className="badge badge-primary" style={{ position: 'absolute', top: 16, right: 16 }}>My Doctor</span>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: doc.color + '20', color: doc.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18 }}>
          {doc.avatar}
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 15 }}>{doc.name}</p>
          <p style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 500 }}>{doc.specialization}</p>
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{doc.department}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={13} style={{ color: '#F59E0B' }} /> {doc.rating}</span>
        <span>{doc.experience} yrs exp</span>
        <span className={`badge ${doc.status === 'Available' ? 'badge-success' : 'badge-warning'}`}>{doc.status}</span>
      </div>
      <div className="divider" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, margin: '12px 0' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}><Phone size={13} />{doc.phone}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}><Mail size={13} />{doc.email}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}><Calendar size={13} />{doc.schedule}</span>
      </div>
      <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => toast.success(`Booking appointment with ${doc.name}...`)}>
        Book Appointment
      </button>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">My Doctors</h2>
          <p className="page-subtitle">Your care team and available specialists</p>
        </div>
      </div>

      {myDoctor && (
        <>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>PRIMARY DOCTOR</h3>
          <div style={{ marginBottom: 24, maxWidth: 360 }}>
            <DoctorCard doc={myDoctor} isPrimary />
          </div>
        </>
      )}

      <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>OTHER SPECIALISTS</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {others.map(d => <DoctorCard key={d.id} doc={d} />)}
      </div>
    </div>
  );
}
