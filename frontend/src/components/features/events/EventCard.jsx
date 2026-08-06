import React from 'react';
import { Calendar, Clock, MapPin, User, Ticket } from 'lucide-react';

const EventCard = ({ event, onRegister }) => {
  return (
    <div className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {event.image_url && (
        <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
          <img
            src={event.image_url}
            alt={event.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition)' }}
          />
          <span
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'var(--primary)',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.25rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase',
            }}
          >
            {event.category}
          </span>
        </div>
      )}

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{event.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem', flexGrow: 1 }}>
          {event.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={16} color="var(--primary)" /> <span>{event.date}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={16} color="var(--primary)" /> <span>{event.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={16} color="var(--primary)" /> <span>{event.location}</span>
          </div>
        </div>

        <button
          onClick={() => onRegister(event)}
          className="btn btn-primary"
          disabled={!event.is_registration_open}
          style={{ width: '100%' }}
        >
          <Ticket size={16} />
          {event.is_registration_open ? 'Register Now' : 'Registrations Closed'}
        </button>
      </div>
    </div>
  );
};

export default EventCard;
