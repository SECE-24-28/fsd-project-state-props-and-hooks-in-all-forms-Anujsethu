import React from 'react';
import { Users, Stethoscope, BedDouble } from 'lucide-react';
import data from '../data/data.json';
import './Departments.css';

export default function Departments() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Departments</h2>
          <p className="page-subtitle">{data.departments.length} active departments</p>
        </div>
      </div>

      <div className="dept-grid">
        {data.departments.map(dept => (
          <div key={dept.id} className="dept-card card">
            <div className="dept-icon">{dept.icon}</div>
            <h3 className="dept-name">{dept.name}</h3>
            <p className="dept-head">Head: {dept.head}</p>
            <div className="divider" />
            <div className="dept-stats">
              <div className="dept-stat">
                <Stethoscope size={15} style={{ color: 'var(--primary)' }} />
                <span>{dept.doctors} Doctors</span>
              </div>
              <div className="dept-stat">
                <Users size={15} style={{ color: '#22C55E' }} />
                <span>{dept.patients} Patients</span>
              </div>
              <div className="dept-stat">
                <BedDouble size={15} style={{ color: '#8B5CF6' }} />
                <span>{dept.beds} Beds</span>
              </div>
            </div>
            <div className="dept-progress">
              <div className="dept-progress-label">
                <span>Bed Occupancy</span>
                <span>{Math.round((dept.patients / dept.beds) * 100)}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${Math.min((dept.patients / dept.beds) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
