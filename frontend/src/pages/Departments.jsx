import React, { useEffect, useState } from 'react';
import { getDepartments } from '../services/api';
import { Cpu, Radio, Wrench, Brain, Briefcase, Users, BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  Cpu: Cpu,
  Radio: Radio,
  Wrench: Wrench,
  Brain: Brain,
  Briefcase: Briefcase,
};

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);

  useEffect(() => {
    getDepartments()
      .then((data) => {
        setDepartments(data);
        if (data.length > 0) setSelectedDept(data[0]);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Academic Excellence</span>
          <h1 className="section-title">Academic Departments</h1>
          <p className="section-desc">
            Explore our state-of-the-art engineering and management departments equipped with research labs, expert faculty, and specialized curriculum.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {departments.map((dept) => {
            const IconComp = iconMap[dept.icon_name] || Cpu;
            return (
              <div key={dept.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '14px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconComp size={28} />
                  </div>
                  <span className="section-badge" style={{ margin: 0, fontSize: '0.75rem' }}>Est. {dept.established_year}</span>
                </div>

                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  {dept.code} DEPARTMENT
                </span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>{dept.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>
                  {dept.description}
                </p>

                <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span><strong>Head of Dept:</strong></span>
                    <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{dept.hod_name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span><strong>Intake Capacity:</strong></span>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{dept.intake_capacity} Seats</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span><strong>Faculty Members:</strong></span>
                    <span>{dept.faculty_count} Professors</span>
                  </div>
                </div>

                <div>
                  <h5 style={{ fontSize: '0.85rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Offered Programs:</h5>
                  <p style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}>{dept.courses_offered}</p>
                </div>

                <Link to={`/faculty?department=${dept.id}`} className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }}>
                  View Department Faculty <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Departments;
