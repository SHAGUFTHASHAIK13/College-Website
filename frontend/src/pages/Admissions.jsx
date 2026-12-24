import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitAdmission, extractApiError } from '../services/api';
import { CheckCircle, ShieldCheck, FileCheck, HelpCircle, ArrowRight, Save, Award } from 'lucide-react';

const DRAFT_KEY = 'apex_admission_draft';

const Admissions = ({ showToast }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(() => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      try { return JSON.parse(savedDraft); } catch (e) {}
    }
    return {
      student_name: '',
      email: '',
      phone: '',
      course_applied: 'B.Tech Computer Science & Engineering',
      high_school_percentage: '',
    };
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);
  const [error, setError] = useState('');

  // Auto-save draft in localStorage
  useEffect(() => {
    if (!submittedApp) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    }
  }, [formData, submittedApp]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await submitAdmission({
        ...formData,
        high_school_percentage: parseFloat(formData.high_school_percentage),
      });

      setSubmitting(false);
      setSubmittedApp(res);
      localStorage.removeItem(DRAFT_KEY);
      showToast('Application submitted successfully!', 'success');
    } catch (err) {
      setSubmitting(false);
      setError(extractApiError(err, 'Submission failed. Please check form values and try again.'));
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Academic Session 2026-27</span>
          <h1 className="section-title">Admissions & Applications</h1>
          <p className="section-desc">
            Take the first step toward your engineering & management career. Complete your application online in less than 5 minutes.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'start' }}>
          {/* Eligibility & Info */}
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Eligibility & Programs</h2>

            <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                <Award size={20} /> B.Tech Programs (4 Years)
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                10+2 with Physics, Mathematics & Chemistry/CS with a minimum aggregate of 60% marks. JEE Main or State Entrance rank.
              </p>
              <span className="section-badge" style={{ margin: 0, fontSize: '0.75rem' }}>Annual Fee: $3,200 / ₹1,80,000</span>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                <Award size={20} /> M.Tech Programs (2 Years)
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                B.E./B.Tech degree in relevant discipline with minimum 65% aggregate score or GATE percentile.
              </p>
              <span className="section-badge" style={{ margin: 0, fontSize: '0.75rem' }}>Annual Fee: $3,800 / ₹2,10,000</span>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                <Award size={20} /> MBA Programs (2 Years)
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                Bachelor's degree in any discipline with minimum 50% marks + CAT/MAT/XAT score card.
              </p>
              <span className="section-badge" style={{ margin: 0, fontSize: '0.75rem' }}>Annual Fee: $4,200 / ₹2,40,000</span>
            </div>
          </div>

          {/* Online Application Form */}
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            {submittedApp ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(34, 197, 94, 0.15)', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                  <FileCheck size={36} />
                </div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Application Submitted!</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Thank you for applying to Apex Institute. Keep your Application ID safe for tracking.
                </p>

                <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>YOUR UNIQUE APPLICATION ID</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.05em', margin: '0.5rem 0' }}>
                    {submittedApp.application_id}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#22c55e', fontWeight: 700 }}>
                    Status: {submittedApp.status}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button className="btn btn-primary" onClick={() => navigate(`/track-status?query=${submittedApp.application_id}`)}>
                    Track Application Status <ArrowRight size={16} />
                  </button>
                  <button className="btn btn-outline" onClick={() => setSubmittedApp(null)}>
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.6rem' }}>Application Form</h2>
                  <span style={{ fontSize: '0.75rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                    <Save size={14} /> Auto-Saving Draft
                  </span>
                </div>

                {error && (
                  <div style={{ padding: '0.85rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name of Student *</label>
                    <input
                      type="text"
                      name="student_name"
                      required
                      className="form-input"
                      placeholder="e.g. Johnathan Doe"
                      value={formData.student_name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="form-input"
                      placeholder="john.doe@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="form-input"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Course Applied For *</label>
                    <select
                      name="course_applied"
                      className="form-select"
                      value={formData.course_applied}
                      onChange={handleChange}
                    >
                      <option value="B.Tech Computer Science & Engineering">B.Tech Computer Science & Engineering</option>
                      <option value="B.Tech Electronics & Communication">B.Tech Electronics & Communication</option>
                      <option value="B.Tech Artificial Intelligence & Data Science">B.Tech Artificial Intelligence & Data Science</option>
                      <option value="B.Tech Mechanical Engineering">B.Tech Mechanical Engineering</option>
                      <option value="MBA Management Studies">MBA Management Studies</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">High School (10+2) Percentage *</label>
                    <input
                      type="number"
                      step="0.1"
                      min="50"
                      max="100"
                      name="high_school_percentage"
                      required
                      className="form-input"
                      placeholder="e.g. 92.5"
                      value={formData.high_school_percentage}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '1rem' }} disabled={submitting}>
                    {submitting ? 'Submitting Application...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
