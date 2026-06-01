import React, { useState } from 'react';
import { Outlet, useNavigate, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AppContext';
import data from '../data/data.json';

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuth();
  const unread = data.notifications.filter(n => !n.read).length;

  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <div className={`main-content ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <Navbar
          onMenuClick={() => setCollapsed(c => !c)}
          unreadCount={unread}
          collapsed={collapsed}
        />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
