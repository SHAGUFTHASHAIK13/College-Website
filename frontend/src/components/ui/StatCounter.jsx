import React, { useEffect, useState } from 'react';
import { getInstituteStats } from '../../services/api';
import { Users, GraduationCap, Briefcase, Award, BookOpen } from 'lucide-react';

const iconMap = {
  Users: Users,
  GraduationCap: GraduationCap,
  Briefcase: Briefcase,
  Award: Award,
  BookOpen: BookOpen,
};

const StatCounter = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    getInstituteStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Stats fetch error:', err));
  }, []);

  if (stats.length === 0) return null;

  return (
    <div style={{ background: 'var(--primary)', color: '#ffffff', padding: '3.5rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {stats.map((item) => {
            const IconComp = iconMap[item.icon_name] || Users;
            return (
              <div key={item.id || item.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <IconComp size={28} />
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.95rem', opacity: 0.9, marginTop: '0.4rem', fontWeight: 600 }}>
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatCounter;
