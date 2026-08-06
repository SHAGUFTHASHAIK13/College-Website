import React, { useEffect, useState } from 'react';
import { getAnnouncements } from '../../services/api';
import { Bell } from 'lucide-react';

const Ticker = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    getAnnouncements(true)
      .then((data) => {
        setAnnouncements(data);
      })
      .catch((err) => console.error('Ticker fetch error:', err));
  }, []);

  if (announcements.length === 0) return null;

  return (
    <div className="ticker-bar">
      <div className="ticker-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
        <Bell size={12} /> LIVE UPDATES
      </div>
      <div className="ticker-content">
        {announcements.map((item, index) => (
          <span key={item.id || index} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <strong>[{item.category}]</strong> {item.title}
          </span>
        ))}
        {/* Duplicate list for seamless infinite loop */}
        {announcements.map((item, index) => (
          <span key={`dup-${item.id || index}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <strong>[{item.category}]</strong> {item.title}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
