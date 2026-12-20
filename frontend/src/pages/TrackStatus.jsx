import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackAdmissionStatus } from '../services/api';
import { Search, FileText, CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

const TrackStatus = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('query') || '';

  const [query, setQuery] = useState(initialQuery);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    setErrorMsg('');
    try {
      const data = await trackAdmissionStatus(query.trim());
      setResult(data);
      setLoading(false);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || '');
      setResult({ found: false });
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) handleTrack();
  }, [initialQuery]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span style={{ color: '#22c55e', background: 'rgba(34, 197, 94, 0.15)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem' }}>✓ Approved</span>;
      case 'Rejected':
        return <span style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.15)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem' }}>✕ Rejected</span>;
      default:
        return <span style={{ color: 'var(--primary)', background: 'var(--primary-light)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem' }}>⏳ Under Review</span>;
    }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Student Portal</span>
          <h1 className="section-title">Track Application Status</h1>
          <p className="section-desc">
            Enter your unique Application ID (UUID) to check the current review stage of your admission.
          </p>
        </div>

        {/* Search Input Box */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <form onSubmit={handleTrack} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flexGrow: 1, minWidth: '240px' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Application UUID (e.g. 550e8400-e29b-41d4-a716-446655440000)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.85rem 1.75rem' }} disabled={loading}>
              <Search size={18} /> {loading ? 'Searching...' : 'Track Status'}
            </button>
          </form>
        </div>

        {/* Search Results */}
        {searched && (
          <div>
            {!result || !result.found || !result.applications || result.applications.length === 0 ? (
              <div className="glass-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
                <h3>{errorMsg ? 'Invalid Application ID' : 'No Application Found'}</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {errorMsg || (
                    <>We could not find any records matching "<strong>{query}</strong>". Please verify your entry and try again.</>
                  )}
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {result.applications.map((app) => (
                  <div key={app.id} className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>APPLICATION ID</span>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', fontFamily: 'monospace', margin: '0.2rem 0' }}>{app.application_id}</h3>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Submitted on {new Date(app.created_at).toLocaleDateString()}</div>
                      </div>
                      <div>{getStatusBadge(app.status)}</div>
                    </div>

                    <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', fontSize: '0.9rem' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Candidate Name</span>
                        <strong>{app.student_name}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Course Applied</span>
                        <strong>{app.course_applied}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>High School Score</span>
                        <strong>{app.high_school_percentage}%</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackStatus;
