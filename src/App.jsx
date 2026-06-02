import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, AuthProvider, useAuth } from './context/AppContext';
import { HospitalProvider } from './context/HospitalContext';
import ProtectedRoute, { AdminRoute, PatientRoute } from './routes/ProtectedRoute';
import AppLayout from './routes/AppLayout';

// Auth pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Admin pages
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import Departments from './pages/Departments';
import Billing from './pages/Billing';
import Staff from './pages/Staff';
import Reports from './pages/Reports';

// Patient portal pages
import PatientDashboard from './pages/PatientDashboard';
import MyAppointments from './pages/MyAppointments';
import MyRecords from './pages/MyRecords';
import MyPrescriptions from './pages/MyPrescriptions';
import MyBilling from './pages/MyBilling';
import MyDoctors from './pages/MyDoctors';

// Shared pages
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Help from './pages/Help';
import NotFound from './pages/NotFound';

import './styles/global.css';

// Smart root redirect based on role
function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/dashboard' : '/my-dashboard'} replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HospitalProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', fontSize: 14 },
              duration: 3000,
            }}
          />
          <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot" element={<ForgotPassword />} />

            {/* App shell (sidebar + navbar) */}
            <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route index element={<RootRedirect />} />

              {/* ── Admin only routes ── */}
              <Route path="dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
              <Route path="patients" element={<AdminRoute><Patients /></AdminRoute>} />
              <Route path="doctors" element={<AdminRoute><Doctors /></AdminRoute>} />
              <Route path="appointments" element={<AdminRoute><Appointments /></AdminRoute>} />
              <Route path="departments" element={<AdminRoute><Departments /></AdminRoute>} />
              <Route path="billing" element={<AdminRoute><Billing /></AdminRoute>} />
              <Route path="staff" element={<AdminRoute><Staff /></AdminRoute>} />
              <Route path="reports" element={<AdminRoute><Reports /></AdminRoute>} />

              {/* ── Patient only routes ── */}
              <Route path="my-dashboard" element={<PatientRoute><PatientDashboard /></PatientRoute>} />
              <Route path="my-appointments" element={<PatientRoute><MyAppointments /></PatientRoute>} />
              <Route path="my-records" element={<PatientRoute><MyRecords /></PatientRoute>} />
              <Route path="my-prescriptions" element={<PatientRoute><MyPrescriptions /></PatientRoute>} />
              <Route path="my-billing" element={<PatientRoute><MyBilling /></PatientRoute>} />
              <Route path="my-doctors" element={<PatientRoute><MyDoctors /></PatientRoute>} />

              {/* ── Shared routes (both roles) ── */}
              <Route path="notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
              <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="help" element={<ProtectedRoute><Help /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </HospitalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
