import React, { useState } from 'react';
import { registerForEvent } from '../../../services/api';
import { X, Calendar, MapPin, User, CheckCircle2 } from 'lucide-react';

const EventModal = ({ event, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    participant_name: '',
    participant_email: '',
    phone: '',
    college_name: 'Apex Institute of Technology',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!event) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await registerForEvent(event.id, formData);
      setLoading(false);
      onSuccess(res.message || `Registered for ${event.title}!`);
      onClose();
    } catch (err) {
      setLoading(false);
      const data = err.response?.data;
      const firstFieldError =
        data && typeof data === 'object'
          ? Object.values(data).flat().find((v) => typeof v === 'string')
          : null;
      setError(data?.error || data?.detail || firstFieldError || 'Failed to submit registration. Please try again.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)' }}
        >
          <X size={24} />
        </button>

        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Register for {event.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Fill in your details below to receive your event entry pass.
        </p>

        {error && (
          <div style={{ padding: '0.75rem 1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Alex Smith"
              value={formData.participant_name}
              onChange={(e) => setFormData({ ...formData, participant_name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-input"
              placeholder="alex@example.com"
              value={formData.participant_email}
              onChange={(e) => setFormData({ ...formData, participant_email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Contact Phone</label>
            <input
              type="tel"
              required
              className="form-input"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">College / Organization</label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.college_name}
              onChange={(e) => setFormData({ ...formData, college_name: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Confirm Registration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
