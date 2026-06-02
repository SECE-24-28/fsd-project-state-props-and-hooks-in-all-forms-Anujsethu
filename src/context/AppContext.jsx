import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();
const AuthContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Demo accounts — in production replace with real API calls
const DEMO_ACCOUNTS = [
  { email: 'admin@hospital.com', password: 'admin123', name: 'Admin User', role: 'admin', avatar: 'AU', department: 'Administration', phone: '555-0001', blood: 'A+', age: 35, gender: 'Male' },
  { email: 'patient@email.com', password: 'patient123', name: 'Alice Johnson', role: 'patient', avatar: 'AJ', department: null, phone: '555-0101', blood: 'A+', age: 34, gender: 'Female', doctor: 'Dr. James Smith', condition: 'Hypertension', patientId: 'P-001' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hms_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password, selectedRole) => {
    const demo = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
    if (demo) {
      setUser(demo);
      localStorage.setItem('hms_user', JSON.stringify(demo));
      // Session storage: temporary session info
      sessionStorage.setItem('hms_session_user', JSON.stringify({ name: demo.name, email: demo.email, role: demo.role }));
      sessionStorage.setItem('hms_session_role', demo.role);
      sessionStorage.setItem('hms_login_time', new Date().toISOString());
      return { success: true, role: demo.role };
    }
    if (email && password.length >= 6) {
      const initials = email.split('@')[0].slice(0, 2).toUpperCase();
      const userData = {
        name: selectedRole === 'admin' ? 'Admin User' : 'Patient User',
        email,
        role: selectedRole || 'patient',
        avatar: initials,
        phone: '',
        blood: 'A+',
        age: '',
        gender: 'Male',
        patientId: selectedRole === 'patient' ? 'P-' + Date.now().toString().slice(-4) : null,
        doctor: selectedRole === 'patient' ? 'Dr. James Smith' : null,
        condition: selectedRole === 'patient' ? 'General' : null,
      };
      setUser(userData);
      localStorage.setItem('hms_user', JSON.stringify(userData));
      sessionStorage.setItem('hms_session_user', JSON.stringify({ name: userData.name, email: userData.email, role: userData.role }));
      sessionStorage.setItem('hms_session_role', userData.role);
      sessionStorage.setItem('hms_login_time', new Date().toISOString());
      return { success: true, role: userData.role };
    }
    return { success: false };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hms_user');
    sessionStorage.removeItem('hms_session_user');
    sessionStorage.removeItem('hms_session_role');
    sessionStorage.removeItem('hms_login_time');
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('hms_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
export const useAuth = () => useContext(AuthContext);
