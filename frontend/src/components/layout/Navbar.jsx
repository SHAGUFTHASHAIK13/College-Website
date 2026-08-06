import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { NAV_ITEMS } from '../../constants/navLinks';
import { Sun, Moon, GraduationCap, Menu, X, Search, FileText } from 'lucide-react';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>
          <div>
            <div style={{ lineHeight: 1.1 }}>APEX</div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', opacity: 0.85, fontWeight: 600 }}>
              INSTITUTE OF TECH
            </div>
          </div>
        </Link>

        <nav>
          <ul className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/track-status" className="btn btn-outline" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
            <FileText size={15} /> Track Application
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
            }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-main)' }}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
