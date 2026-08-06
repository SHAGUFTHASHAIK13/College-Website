import React from 'react';
import { Target, Compass, Award, Shield, CheckCircle, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-badge">About Our Institution</span>
          <h1 className="section-title">Apex Institute of Technology</h1>
          <p className="section-desc">
            Established in 2005, Apex Institute is a benchmark of quality education, innovative scientific research, and holistic career transformation.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: '14px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Compass size={28} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Vision</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              To be globally recognized as a premier center of technical education and research that inspires creative thinking, fosters ethical leadership, and empowers students to address global challenges.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: '14px', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Target size={28} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Mission</h2>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} /> Provide industry-aligned curriculum with experiential learning labs.</li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} /> Drive interdisciplinary research and commercialize student patents.</li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} /> Nurture entrepreneurial mindsets through our campus incubator.</li>
            </ul>
          </div>
        </div>

        {/* Message from HOD / Principal */}
        <div className="glass-card" style={{ padding: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span className="section-badge">Leadership Message</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Principal's Address</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.7 }}>
              "Welcome to Apex Institute of Technology. Education here is not just about earning degrees; it is a transformative journey of discovering your potential, mastering state-of-the-art technologies, and preparing yourself for leadership in a rapidly evolving digital world."
            </p>
            <h4 style={{ fontSize: '1.1rem' }}>Dr. Aris Thorne, Ph.D (MIT)</h4>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>Principal & Director of Research</span>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Principal"
              style={{ width: '100%', height: 350, objectFit: 'cover', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
