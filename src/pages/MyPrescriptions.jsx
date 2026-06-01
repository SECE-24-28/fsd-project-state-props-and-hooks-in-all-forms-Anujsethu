import React from 'react';
import { Pill, Clock, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const prescriptions = [
  { id: 1, medicine: 'Amlodipine 5mg', doctor: 'Dr. James Smith', date: '2024-02-01', duration: '30 days', frequency: 'Once daily (morning)', status: 'Active', instructions: 'Take with or without food. Do not crush or chew.', refills: 2 },
  { id: 2, medicine: 'Lisinopril 10mg', doctor: 'Dr. James Smith', date: '2024-02-01', duration: '30 days', frequency: 'Once daily (evening)', status: 'Active', instructions: 'Take at the same time each day. Monitor blood pressure regularly.', refills: 2 },
  { id: 3, medicine: 'Aspirin 81mg', doctor: 'Dr. James Smith', date: '2024-01-15', duration: '90 days', frequency: 'Once daily', status: 'Active', instructions: 'Take with food to reduce stomach upset.', refills: 1 },
  { id: 4, medicine: 'Metformin 500mg', doctor: 'Dr. Priya Patel', date: '2023-12-10', duration: '30 days', frequency: 'Twice daily', status: 'Expired', instructions: 'Take with meals.', refills: 0 },
];

export default function MyPrescriptions() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">My Prescriptions</h2>
          <p className="page-subtitle">{prescriptions.filter(p => p.status === 'Active').length} active prescriptions</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {prescriptions.map(p => (
          <div key={p.id} className="card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: p.status === 'Active' ? '#22C55E20' : 'var(--bg)', color: p.status === 'Active' ? '#22C55E' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Pill size={18} />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>{p.medicine}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.doctor}</p>
                </div>
              </div>
              <span className={`badge ${p.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{p.status}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
                <Clock size={13} /> {p.frequency}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 12 }}>
                <span>Duration: {p.duration}</span>
                <span>Refills: {p.refills}</span>
              </div>
            </div>

            <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '10px 12px', marginTop: 12, fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              📋 {p.instructions}
            </div>

            {p.status === 'Active' && p.refills > 0 && (
              <button className="btn btn-secondary btn-sm" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} onClick={() => toast.success(`Refill request sent for ${p.medicine}`)}>
                <RefreshCw size={13} /> Request Refill
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
