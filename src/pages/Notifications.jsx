import React, { useState } from 'react';
import { Bell, Calendar, FlaskConical, CreditCard, AlertTriangle, Clock, Users, CheckCheck } from 'lucide-react';
import data from '../data/data.json';
import './Notifications.css';

const categoryIcon = c => ({ appointment: Calendar, lab: FlaskConical, billing: CreditCard, alert: AlertTriangle, schedule: Clock, staff: Users }[c] || Bell);
const categoryColor = c => ({ appointment: '#0EA5E9', lab: '#8B5CF6', billing: '#22C55E', alert: '#EF4444', schedule: '#F59E0B', staff: '#EC4899' }[c] || '#64748B');

export default function Notifications() {
  const [notifs, setNotifs] = useState(data.notifications);
  const [filter, setFilter] = useState('all');

  const markRead = id => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const markAll = () => setNotifs(n => n.map(x => ({ ...x, read: true })));

  const filtered = filter === 'unread' ? notifs.filter(n => !n.read) : notifs;
  const unread = notifs.filter(n => !n.read).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Notifications</h2>
          <p className="page-subtitle">{unread} unread notifications</p>
        </div>
        <button className="btn btn-secondary" onClick={markAll}><CheckCheck size={16} /> Mark all as read</button>
      </div>

      <div className="card">
        <div className="notif-tabs">
          {['all', 'unread'].map(t => (
            <button key={t} className={`filter-tab ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
              {t === 'all' ? `All (${notifs.length})` : `Unread (${unread})`}
            </button>
          ))}
        </div>

        <div className="notif-list">
          {filtered.map(n => {
            const Icon = categoryIcon(n.category);
            const color = categoryColor(n.category);
            return (
              <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`} onClick={() => markRead(n.id)}>
                <div className="notif-icon" style={{ background: color + '20', color }}><Icon size={18} /></div>
                <div className="notif-content">
                  <div className="notif-header-row">
                    <p className="notif-title">{n.title}</p>
                    {!n.read && <span className="notif-dot" />}
                  </div>
                  <p className="notif-msg">{n.message}</p>
                  <p className="notif-time">{n.time}</p>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
              <Bell size={32} style={{ marginBottom: 8, opacity: 0.4 }} />
              <p>No notifications</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
