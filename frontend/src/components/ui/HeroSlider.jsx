import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../constants/heroSlides';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Award, Sparkles } from 'lucide-react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div style={{ position: 'relative', height: '82vh', minHeight: '550px', overflow: 'hidden', color: '#ffffff' }}>
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.45) 100%), url(${slide.bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1)',
            zIndex: index === currentSlide ? 1 : 0,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div className="container">
            <div style={{ maxWidth: '720px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 1.1rem',
                  background: 'var(--accent)',
                  color: '#0f172a',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-full)',
                  marginBottom: '1.25rem',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)',
                }}
              >
                <Sparkles size={16} /> {slide.tag}
              </span>
              <h1 style={{ fontSize: '3.2rem', lineHeight: 1.15, fontWeight: 800, marginBottom: '1rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                {slide.title}
              </h1>
              <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '2rem', lineHeight: 1.6 }}>
                {slide.desc}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/admissions" className="btn btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}>
                  Apply For Admission <ArrowRight size={18} />
                </Link>
                <Link to="/departments" className="btn btn-outline" style={{ padding: '0.9rem 2rem', fontSize: '1.05rem', color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)' }}>
                  Explore Programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        style={{
          position: 'absolute',
          left: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(8px)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'var(--transition)',
        }}
      >
        <ChevronLeft size={26} />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        style={{
          position: 'absolute',
          right: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(8px)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'var(--transition)',
        }}
      >
        <ChevronRight size={26} />
      </button>

      {/* Slide Indicators */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '0.5rem' }}>
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: i === currentSlide ? 36 : 12,
              height: 10,
              borderRadius: 'var(--radius-full)',
              background: i === currentSlide ? 'var(--accent)' : 'rgba(255, 255, 255, 0.4)',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
