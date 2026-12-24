import React, { useState } from 'react';
import { submitContact, extractApiError } from '../services/api';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitContact(formData);
      setSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      showToast('Thank you! Your inquiry message has been received.', 'success');
    } catch (err) {
      setSubmitting(false);
      showToast(extractApiError(err, 'Failed to send message. Please try again.'), 'error');
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Get In Touch</span>
          <h1 className="section-title">Contact Us & Campus Location</h1>
          <p className="section-desc">
            Have questions regarding admissions, research collaborations, or campus visits? Reach out to our administrative team.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          {/* Contact Details Cards */}
          <div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Campus Office Hours</h2>

            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Main Campus Address</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Tech Knowledge Campus, Innovation Boulevard, Apex City - 560001
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Phone Helpline</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Toll-Free: +1 (800) 123-APEX<br />Admissions: +91 98765 43210
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Clock size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Administrative Hours</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Monday - Saturday: 09:00 AM - 05:00 PM<br />Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Send Us a Message</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="sarah@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="Inquiry about B.Tech CSE Admissions"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message Content *</label>
                <textarea
                  rows="4"
                  required
                  className="form-textarea"
                  placeholder="Type your message or inquiry here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', marginTop: '1rem' }} disabled={submitting}>
                <Send size={18} /> {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
