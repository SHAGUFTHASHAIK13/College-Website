import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/ui/HeroSlider';
import Ticker from '../components/layout/Ticker';
import StatCounter from '../components/ui/StatCounter';
import EventCard from '../components/features/events/EventCard';
import EventModal from '../components/features/events/EventModal';
import { HOME_FAQS } from '../constants/faqs';
import { getDepartments, getEvents, getTestimonials } from '../services/api';
import { ArrowRight, Cpu, Radio, Wrench, Brain, Briefcase, ChevronDown, Star, CheckCircle, ShieldCheck } from 'lucide-react';

const iconMap = {
  Cpu: Cpu,
  Radio: Radio,
  Wrench: Wrench,
  Brain: Brain,
  Briefcase: Briefcase,
};


const Home = ({ showToast }) => {
  const [departments, setDepartments] = useState([]);
  const [events, setEvents] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    getDepartments().then((data) => setDepartments(data.slice(0, 4))).catch(console.error);
    getEvents().then((data) => setEvents(data.slice(0, 3))).catch(console.error);
    getTestimonials().then((data) => setTestimonials(data)).catch(console.error);
  }, []);

  return (
    <div>
      <Ticker />
      <HeroSlider />
      <StatCounter />

      {/* Academic Departments Overview */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">Academic Excellence</span>
            <h2 className="section-title">World-Class Engineering & Management</h2>
            <p className="section-desc">
              Explore industry-accredited degree programs crafted with hands-on lab training, research opportunities, and global exposure.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {departments.map((dept) => {
              const IconComp = iconMap[dept.icon_name] || Cpu;
              return (
                <div key={dept.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: 50, height: 50, borderRadius: '12px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <IconComp size={26} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    CODE: {dept.code}
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>{dept.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>
                    {dept.description}
                  </p>
                  <Link to={`/departments`} className="btn btn-outline" style={{ marginTop: 'auto', width: '100%' }}>
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/departments" className="btn btn-primary">
              View All 5 Departments <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section" style={{ background: 'var(--bg-card-solid)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">Campus Life & Workshops</span>
            <h2 className="section-title">Upcoming Events & Hackathons</h2>
            <p className="section-desc">
              Connect, collaborate, and compete in premier national technical fests, hackathons, and global research symposiums.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {events.map((event) => (
              <EventCard key={event.id} event={event} onRegister={(evt) => setSelectedEvent(evt)} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/events" className="btn btn-outline">
              Explore Full Event Calendar <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">Alumni Success Stories</span>
            <h2 className="section-title">Hear From Our Achievers</h2>
            <p className="section-desc">
              Discover how Apex Institute shaped the careers of leading engineers and innovators working worldwide.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map((t) => (
              <div key={t.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--accent)', marginBottom: '1rem' }}>
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', flexGrow: 1 }}>
                  "{t.message}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={t.avatar_url} alt={t.student_name} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ fontSize: '1rem' }}>{t.student_name}</h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{t.company}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.course} • {t.batch}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="section" style={{ background: 'var(--bg-card-solid)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">Help & FAQs</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-desc">Have questions about admissions, fees, or eligibility? Find instant answers below.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {HOME_FAQS.map((faq, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.25rem 1.5rem', cursor: 'pointer' }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '1.05rem' }}>
                  <span>{faq.q}</span>
                  <ChevronDown size={20} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
                </div>
                {openFaq === i && (
                  <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.95rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Registration Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSuccess={(msg) => showToast(msg, 'success')}
        />
      )}
    </div>
  );
};

export default Home;
