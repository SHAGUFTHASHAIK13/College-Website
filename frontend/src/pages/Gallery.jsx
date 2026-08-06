import React, { useEffect, useState } from 'react';
import GalleryLightbox from '../components/ui/GalleryLightbox';
import { getGalleryImages } from '../services/api';
import { Image, Maximize2 } from 'lucide-react';

const categories = ['All', 'Campus', 'Labs', 'Library', 'Sports'];

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getGalleryImages(activeCategory)
      .then((data) => {
        setImages(data);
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
          <span className="section-badge">Campus Media</span>
          <h1 className="section-title">Photo Gallery & Campus Life</h1>
          <p className="section-desc">
            Explore our state-of-the-art campus, digital libraries, research laboratories, and sports infrastructure.
          </p>
        </div>

        {/* Category Pills */}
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

        {/* Image Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>Loading gallery...</div>
        ) : images.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <Image size={48} color="var(--text-light)" style={{ marginBottom: '1rem' }} />
            <h3>No photos found in this category</h3>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {images.map((img, index) => (
              <div
                key={img.id}
                className="glass-card"
                style={{ overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
                onClick={() => setLightboxIndex(index)}
              >
                <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={img.image_url}
                    alt={img.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(15, 23, 42, 0.4)',
                      opacity: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      transition: 'opacity 0.3s ease',
                    }}
                    className="gallery-overlay"
                  >
                    <Maximize2 size={32} />
                  </div>
                </div>
                <div style={{ padding: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{img.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>{img.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Modal */}
        <GalleryLightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
          onNext={() => setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
        />
      </div>
    </div>
  );
};

export default Gallery;
