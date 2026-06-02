import React, { createContext, useContext, useState, useEffect } from 'react';
import rawData from '../data/data.json';

const HospitalContext = createContext();

const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export function HospitalProvider({ children }) {
  const [patients, setPatients] = useState(() => load('hms_patients', rawData.patients));
  const [doctors, setDoctors] = useState(() => load('hms_doctors', rawData.doctors));
  const [appointments, setAppointments] = useState(() => load('hms_appointments', rawData.appointments));
  const [billing, setBilling] = useState(() => load('hms_billing', rawData.billing));
  const [staff, setStaff] = useState(() => load('hms_staff', rawData.staff));

  useEffect(() => save('hms_patients', patients), [patients]);
  useEffect(() => save('hms_doctors', doctors), [doctors]);
  useEffect(() => save('hms_appointments', appointments), [appointments]);
  useEffect(() => save('hms_billing', billing), [billing]);
  useEffect(() => save('hms_staff', staff), [staff]);

  // Patients CRUD
  const addPatient = p => setPatients(ps => [...ps, { ...p, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
  const updatePatient = p => setPatients(ps => ps.map(x => x.id === p.id ? p : x));
  const deletePatient = id => setPatients(ps => ps.filter(x => x.id !== id));

  // Doctors CRUD
  const addDoctor = d => setDoctors(ds => [...ds, { ...d, id: Date.now(), patients: 0, rating: 5.0 }]);
  const updateDoctor = d => setDoctors(ds => ds.map(x => x.id === d.id ? d : x));
  const deleteDoctor = id => setDoctors(ds => ds.filter(x => x.id !== id));

  // Appointments CRUD
  const addAppointment = a => setAppointments(as => [...as, { ...a, id: Date.now() }]);
  const updateAppointment = a => setAppointments(as => as.map(x => x.id === a.id ? a : x));
  const deleteAppointment = id => setAppointments(as => as.filter(x => x.id !== id));

  // Billing CRUD
  const addBill = b => setBilling(bs => [...bs, { ...b, id: 'INV-' + Date.now().toString().slice(-4) }]);
  const updateBill = b => setBilling(bs => bs.map(x => x.id === b.id ? b : x));
  const deleteBill = id => setBilling(bs => bs.filter(x => x.id !== id));

  // Staff CRUD
  const addStaff = s => setStaff(ss => [...ss, { ...s, id: Date.now() }]);
  const updateStaff = s => setStaff(ss => ss.map(x => x.id === s.id ? s : x));
  const deleteStaff = id => setStaff(ss => ss.filter(x => x.id !== id));

  return (
    <HospitalContext.Provider value={{
      patients, addPatient, updatePatient, deletePatient,
      doctors, addDoctor, updateDoctor, deleteDoctor,
      appointments, addAppointment, updateAppointment, deleteAppointment,
      billing, addBill, updateBill, deleteBill,
      staff, addStaff, updateStaff, deleteStaff,
    }}>
      {children}
    </HospitalContext.Provider>
  );
}

export const useHospital = () => useContext(HospitalContext);
