import React, { useState } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const records = [
  { id: 1, title: 'Blood Test Report', date: '2024-01-15', doctor: 'Dr. James Smith', type: 'Lab Report', status: 'Normal', details: 'CBC, Lipid Panel, Blood Sugar — All values within normal range. Hemoglobin: 13.5 g/dL, Cholesterol: 185 mg/dL, Blood Sugar: 95 mg/dL.' },
  { id: 2, title: 'ECG Report', date: '2024-01-20', doctor: 'Dr. James Smith', type: 'Cardiology', status: 'Normal', details: 'Electrocardiogram shows normal sinus rhythm. No ST-segment changes. Heart rate: 72 bpm.' },
  { id: 3, title: 'Chest X-Ray', date: '2024-01-28', doctor: 'Dr. Kevin Lee', type: 'Radiology', status: 'Review', details: 'Mild cardiomegaly noted. Lungs clear. No pleural effusion. Recommend follow-up in 3 months.' },
  { id: 4, title: 'Hypertension Follow-up', date: '2024-02-05', doctor: 'Dr. James Smith', type: 'Consultation', status: 'Normal', details: 'BP: 128/82 mmHg. Patient responding well to medication. Continue current treatment plan. Next visit in 1 month.' },
];

const typeColor = t => ({ 'Lab Report': 'badge-primary', 'Cardiology': 'badge-danger', 'Radiology': 'badge-purple', 'Consultation': 'badge-success' }[t] || 'badge-primary');

export default function MyRecords() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Medical Records</h2>
          <p className="page-subtitle">Your complete health history</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {records.map(r => (
          <div key={r.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--purple-light)', color: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <FileText size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 14 }}>{r.title}</p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{r.doctor} · {r.date}</p>
            </div>
            <span className={`badge ${typeColor(r.type)}`}>{r.type}</span>
            <span className={`badge ${r.status === 'Normal' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelected(r)}><Eye size={14} /> View</button>
              <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Downloading...')}><Download size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Medical Record Details">
        {selected && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--purple-light)', color: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={20} />
              </div>
              <div>
                <h3 style={{ fontWeight: 700 }}>{selected.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{selected.doctor} · {selected.date}</p>
              </div>
            </div>
            <div className="divider" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '16px 0' }}>
              {[['Type', selected.type], ['Status', selected.status], ['Doctor', selected.doctor], ['Date', selected.date]].map(([k, v]) => (
                <div key={k}>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{v}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ background: 'var(--bg)', borderRadius: 8, padding: 14, marginTop: 8 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>REPORT DETAILS</p>
              <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.7 }}>{selected.details}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
              <button className="btn btn-primary btn-sm" onClick={() => toast.success('Downloading...')}><Download size={14} /> Download PDF</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
