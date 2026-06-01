import React from 'react';
import './DashboardCard.css';

export default function DashboardCard({ title, value, subtitle, icon: Icon, color, trend }) {
  return (
    <div className="dash-card">
      <div className="dash-card-body">
        <div className="dash-card-info">
          <p className="dash-card-title">{title}</p>
          <p className="dash-card-value">{value}</p>
          {subtitle && <p className="dash-card-sub">{subtitle}</p>}
          {trend && (
            <span className={`dash-card-trend ${trend > 0 ? 'up' : 'down'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
            </span>
          )}
        </div>
        <div className="dash-card-icon" style={{ background: color + '20', color }}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
