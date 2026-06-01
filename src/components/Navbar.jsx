import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Sun, Moon, Menu, Search } from 'lucide-react';
import { useTheme, useAuth } from '../context/AppContext';
import './Navbar.css';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/patients': 'Patients',
  '/doctors': 'Doctors',
  '/appointments': 'Appointments',
  '/departments': 'Departments',
  '/billing': 'Billing',
  '/staff': 'Staff Management',
  '/reports': 'Reports',
  '/notifications': 'Notifications',
  '/profile': 'My Profile',
  '/settings': 'Settings',
  '/help': 'Help & Support',
  // Patient portal
  '/my-dashboard': 'My Dashboard',
  '/my-appointments': 'My Appointments',
  '/my-records': 'Medical Records',
  '/my-prescriptions': 'My Prescriptions',
  '/my-billing': 'My Bills',
  '/my-doctors': 'My Doctors',
};

export default function Navbar({ onMenuClick, unreadCount = 0 }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'HospitalMS';

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="btn-icon nav-menu-btn" onClick={onMenuClick}>
          <Menu size={20} />
        </button>
        <div>
          <h1 className="nav-title">{title}</h1>
          <p className="nav-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="nav-search">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search..." className="search-input" />
        </div>

        <button className="btn-icon icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="btn-icon icon-btn notif-btn" title="Notifications">
          <Bell size={18} />
          {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
        </button>

        <div className="nav-user">
          <div className="avatar" style={{ background: '#0EA5E9', color: '#fff', width: 34, height: 34, fontSize: 13 }}>
            {user?.avatar || 'AU'}
          </div>
          <div className="nav-user-info">
            <p className="nav-user-name">{user?.name || 'Admin'}</p>
            <p className="nav-user-role">{user?.role || 'Administrator'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
