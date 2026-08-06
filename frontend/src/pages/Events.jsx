import React, { useEffect, useState } from 'react';
import EventCard from '../components/features/events/EventCard';
import EventModal from '../components/features/events/EventModal';
import { getEvents } from '../services/api';
import { Calendar, Filter, Sparkles } from 'lucide-react';

const categories = ['All', 'Hackathon', 'Seminar', 'Cultural', 'Workshop'];

const Events = ({ showToast }) => {
  const [events, setEvents] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const cat = activeCategory === 'All' ? '' : activeCategory;
    getEvents(cat)
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [activeCategory]);

  return (
    <div className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Campus Activities</span>
          <h1 className="section-title">Events & Workshops</h1>
          <p className="section-desc">
            Stay updated with upcoming hackathons, guest lectures, cultural carnivals, and scientific conferences.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>Loading events...</div>
        ) : events.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <Calendar size={48} color="var(--text-light)" style={{ marginBottom: '1rem' }} />
            <h3>No events listed in this category</h3>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {events.map((event) => (
              <EventCard key={event.id} event={event} onRegister={(evt) => setSelectedEvent(evt)} />
            ))}
          </div>
        )}

        {/* Registration Modal */}
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            onSuccess={(msg) => showToast(msg, 'success')}
          />
        )}
      </div>
    </div>
  );
};

export default Events;
