import React, { useEffect, useState } from 'react';
import { getPlacements } from '../services/api';
import { Award, Briefcase, TrendingUp, Building2, CheckCircle2 } from 'lucide-react';

const Placements = () => {
  const [placements, setPlacements] = useState([]);

  useEffect(() => {
    getPlacements().then(setPlacements).catch(console.error);
  }, []);

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Career & Training Cell</span>
          <h1 className="section-title">Campus Placements 2025-26</h1>
          <p className="section-desc">
            Apex Institute maintains an enviable track record of connecting engineering graduates with world-leading Fortune 500 tech companies.
          </p>
        </div>

        {/* Placement Highlights Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>44 LPA</div>
            <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Highest International Package</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>12.4 LPA</div>
            <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Average Salary Package</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: 800, color: '#22c55e', fontFamily: 'var(--font-heading)' }}>98.5%</div>
            <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Overall Placement Rate</div>
          </div>
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>180+</div>
            <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Top Corporate Recruiters</div>
          </div>
        </div>

        {/* Top Recruiters Showcase Grid */}
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>Top Recruiting Partners</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {placements.map((item) => (
            <div key={item.id} className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <img src={item.logo_url} alt={item.company_name} style={{ maxHeight: 45, maxWidth: 140, objectFit: 'contain' }} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.company_name}</h3>
              <span className="section-badge" style={{ margin: '0.25rem 0 0.5rem 0', fontSize: '0.75rem' }}>
                {item.packages_offered}
              </span>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {item.students_placed} Graduates Hired ({item.year})
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Placements;
