import React from 'react';
import { Mail, Phone, Award, BookOpen } from 'lucide-react';

const FacultyCard = ({ member }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', position: 'relative' }}>
      <img
        src={member.image_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
        alt={member.name}
        style={{
          width: 110,
          height: 110,
          borderRadius: '50%',
          objectFit: 'cover',
          margin: '0 auto 1rem auto',
          border: '4px solid var(--primary-light)',
          boxShadow: 'var(--shadow-md)',
        }}
      />
      <span
        style={{
          display: 'inline-block',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--primary)',
          background: 'var(--primary-light)',
          padding: '0.2rem 0.75rem',
          borderRadius: 'var(--radius-full)',
          marginBottom: '0.5rem',
        }}
      >
        {member.department_code || 'Dept'}
      </span>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{member.name}</h3>
      <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem' }}>
        {member.designation}
      </p>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
        {member.qualification} • {member.experience_years} Yrs Exp.
      </p>

      {member.research_areas && (
        <div style={{ background: 'var(--bg-main)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          <strong>Research:</strong> {member.research_areas}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <a
          href={`mailto:${member.email}`}
          className="btn btn-outline"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          title={member.email}
        >
          <Mail size={14} /> Email
        </a>
      </div>
    </div>
  );
};

export default FacultyCard;
