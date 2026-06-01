import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Mail, Phone, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import './Help.css';

const faqs = [
  { q: 'How do I add a new patient?', a: 'Go to the Patients page and click "Add Patient". Fill in the required fields and click Save.' },
  { q: 'How do I book an appointment?', a: 'Navigate to Appointments and click "Book Appointment". Select the patient, doctor, date and time.' },
  { q: 'How do I generate an invoice?', a: 'Go to Billing and click "New Invoice". Select the patient and services to generate an invoice.' },
  { q: 'How do I change my password?', a: 'Go to Settings > Change Password. Enter your current password and the new password twice.' },
  { q: 'How do I switch to dark mode?', a: 'Click the moon icon in the top navbar, or go to Settings > Appearance and select Dark Mode.' },
  { q: 'How do I export reports?', a: 'Go to Reports and click "Export Report" to download a PDF of the current report.' },
];

export default function Help() {
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Fill required fields'); return; }
    toast.success('Message sent! We\'ll respond within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Help & Support</h2>
          <p className="page-subtitle">Find answers and get in touch with our team</p>
        </div>
      </div>

      <div className="help-layout">
        {/* FAQ */}
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Frequently Asked Questions</h3>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <div key={i} className="faq-item">
                  <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                    <span>{f.q}</span>
                    {open === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {open === i && <p className="faq-answer">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Contact Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[[Mail, 'Email Support', 'support@hospitalms.com', '#0EA5E9'], [Phone, 'Phone Support', '+1 (555) 000-1234', '#22C55E'], [MessageSquare, 'Live Chat', 'Available 9AM - 6PM EST', '#8B5CF6']].map(([Icon, l, v, c]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: c + '20', color: c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={18} /></div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{l}</p>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Send us a Message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Name *</label>
              <input className="form-control" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className="form-control" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-control" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea className="form-control" rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Describe your issue..." style={{ resize: 'vertical' }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
