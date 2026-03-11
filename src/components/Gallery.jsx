import React, { useState } from 'react';
import { Image, X, Maximize2 } from 'lucide-react';

// Import images from assets
import v1 from '../assets/v1.jpeg';
import v2 from '../assets/v2.jpeg';
import v3 from '../assets/v3.jpeg';
import v4 from '../assets/v4.jpeg';
import v5 from '../assets/v5.jpeg';
import v6 from '../assets/v6.jpeg';
import v7 from '../assets/v7.jpeg';
import v8 from '../assets/v8.jpeg';
import v9 from '../assets/v9.jpeg';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { id: 1, url: v1, title: 'Moment 1' },
    { id: 2, url: v2, title: 'Moment 2' },
    { id: 3, url: v3, title: 'Moment 3' },
    { id: 4, url: v4, title: 'Moment 4' },
    { id: 5, url: v5, title: 'Moment 5' },
    { id: 6, url: v6, title: 'Moment 6' },
    { id: 7, url: v7, title: 'Moment 7' },
    { id: 8, url: v8, title: 'Moment 8' },
    { id: 9, url: v9, title: 'Moment 9' },
  ];

  return (
    <section id="gallery" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Image className="text-accent-primary" /> Modern Gallery
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--accent-secondary)', margin: '0 auto', borderRadius: '2px' }}></div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
            Capturing life's beautiful moments and geographical wonders.
          </p>
        </div>

        <div className="gallery-grid animate-fade-in-up delay-100" style={{ width: '100%', margin: '0 auto' }}>
          {images.map((img) => (
            <div 
              key={img.id} 
              className="gallery-item glass-card"
              onClick={() => setSelectedImg(img)}
              style={{ 
                padding: '0', 
                overflow: 'hidden', 
                aspectRatio: '3/4', 
                cursor: 'pointer',
                position: 'relative',
                width: '100%',
                margin: '0 auto'
              }}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
              />
              <div className="gallery-overlay" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(59, 130, 246, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                backdropFilter: 'blur(4px)'
              }}>
                <Maximize2 size={32} color="white" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImg && (
          <div 
            className="lightbox-overlay"
            onClick={() => setSelectedImg(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.9)',
              backdropFilter: 'blur(10px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'zoom-out',
              animation: 'fadeIn 0.3s ease'
            }}
          >
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                color: 'white',
                borderRadius: '50%',
                padding: '0.75rem',
                cursor: 'pointer'
              }}
            >
              <X size={24} />
            </button>
            
            <div className="lightbox-content" style={{
              width: '70%',
              maxWidth: '1200px',
              height: '80%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'zoomIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              <img 
                src={selectedImg.url} 
                alt={selectedImg.title} 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain', 
                  borderRadius: '1rem',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }} 
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
