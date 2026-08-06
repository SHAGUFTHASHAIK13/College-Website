import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Globe, ArrowRight, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-card-solid)', borderTop: '1px solid var(--border-color)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          <div>
            <div className="brand-logo" style={{ marginBottom: '1.25rem' }}>
              <div className="brand-icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <div style={{ lineHeight: 1.1 }}>APEX INSTITUTE</div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                  OF TECHNOLOGY
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Empowering future engineers, innovators, and business leaders through world-class research, state-of-the-art infrastructure, and holistic academic excellence.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <span className="section-badge" style={{ fontSize: '0.75rem', margin: 0 }}>NAAC A++ Accredited</span>
              <span className="section-badge" style={{ fontSize: '0.75rem', margin: 0, background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>NIRF Rank #42</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li><Link to="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> About Apex</Link></li>
              <li><Link to="/departments" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> Academic Departments</Link></li>
              <li><Link to="/faculty" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> Faculty Directory</Link></li>
              <li><Link to="/admissions" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> Apply for Admissions</Link></li>
              <li><Link to="/placements" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> Training & Placements</Link></li>
              <li><Link to="/track-status" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowRight size={14} /> Track Application Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Departments</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Computer Science & Engineering</li>
              <li>Electronics & Communication</li>
              <li>Artificial Intelligence & Data Science</li>
              <li>Mechanical Engineering</li>
              <li>Department of Management Studies</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>Tech Knowledge Campus, Innovation Boulevard, Apex City - 560001</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <Phone size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>+1 (800) 123-APEX / +91 98765 43210</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <Mail size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>admissions@apex.edu / info@apex.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>© {new Date().getFullYear()} Apex Institute of Technology. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Mandatory Disclosures</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
