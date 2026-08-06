import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FacultyCard from '../components/features/faculty/FacultyCard';
import { getFaculty, getDepartments } from '../services/api';
import { Search, Filter, Users, RefreshCw } from 'lucide-react';

const Faculty = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDept = searchParams.get('department') || '';

  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDepartments().then(setDepartments).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    getFaculty(selectedDept, searchQuery)
      .then((data) => {
        setFaculty(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedDept, searchQuery]);

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Academic Leadership</span>
          <h1 className="section-title">Faculty Directory</h1>
          <p className="section-desc">
            Search our distinguished scholars, researchers, and professors across engineering and management disciplines.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Search size={16} /> Search by Name or Research Area
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Dr. Aris Thorne or Quantum..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Filter size={16} /> Filter by Department
              </label>
              <select
                className="form-select"
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value);
                  setSearchParams(e.target.value ? { department: e.target.value } : {});
                }}
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name} ({dept.code})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setSelectedDept('');
                  setSearchQuery('');
                  setSearchParams({});
                }}
                style={{ width: '100%', padding: '0.85rem' }}
              >
                <RefreshCw size={16} /> Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Faculty Cards Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            Loading faculty profiles...
          </div>
        ) : faculty.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <Users size={48} color="var(--text-light)" style={{ marginBottom: '1rem' }} />
            <h3>No faculty members found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Try adjusting your search criteria or clearing department filters.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {faculty.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Faculty;
