import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AppContext';
import {
  LayoutDashboard, Users, UserCheck, Calendar, Building2,
  CreditCard, BarChart3, Bell, Settings, HelpCircle,
  LogOut, ChevronLeft, ChevronRight, Stethoscope, UserCog,
  FileText, Pill, Home
} from 'lucide-react';
import './Sidebar.css';

// Admin sees everything
const adminNav = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/patients', icon: Users, label: 'Patients' },
  { path: '/doctors', icon: Stethoscope, label: 'Doctors' },
  { path: '/appointments', icon: Calendar, label: 'Appointments' },
  { path: '/departments', icon: Building2, label: 'Departments' },
  { path: '/billing', icon: CreditCard, label: 'Billing' },
  { path: '/staff', icon: UserCog, label: 'Staff' },
  { path: '/reports', icon: BarChart3, label: 'Reports' },
  { path: '/notifications', icon: Bell, label: 'Notifications' },
  { path: '/profile', icon: UserCheck, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
  { path: '/help', icon: HelpCircle, label: 'Help & Support' },
];

// Patient sees their own portal
const patientNav = [
  { path: '/my-dashboard', icon: Home, label: 'My Dashboard' },
  { path: '/my-appointments', icon: Calendar, label: 'My Appointments' },
  { path: '/my-records', icon: FileText, label: 'Medical Records' },
  { path: '/my-prescriptions', icon: Pill, label: 'Prescriptions' },
  { path: '/my-billing', icon: CreditCard, label: 'My Bills' },
  { path: '/my-doctors', icon: Stethoscope, label: 'My Doctors' },
  { path: '/notifications', icon: Bell, label: 'Notifications' },
  { path: '/profile', icon: UserCheck, label: 'My Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
  { path: '/help', icon: HelpCircle, label: 'Help & Support' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';
  const navItems = isAdmin ? adminNav : patientNav;

  const handleLogout = () => { logout(); navigate('/login'); };

  // Role badge color
  const roleBg = isAdmin ? '#0EA5E9' : '#22C55E';

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon"><Stethoscope size={22} /></div>
        {!collapsed && <span className="brand-name">HospitalMS</span>}
        <button className="collapse-btn" onClick={onToggle}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* User info */}
      {!collapsed && (
        <div className="sidebar-user">
          <div className="avatar" style={{ background: roleBg, color: '#fff' }}>
            {user?.avatar || 'U'}
          </div>
          <div className="user-info">
            <p className="user-name">{user?.name || 'User'}</p>
            <span className="user-role-badge" style={{ background: roleBg + '20', color: roleBg }}>
              {isAdmin ? '⚙ Admin' : '🏥 Patient'}
            </span>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={collapsed ? label : ''}
          >
            <Icon size={18} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <button className="nav-item logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
