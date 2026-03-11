import React from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import vishwasImg from '../assets/vishwas-1.jpg';

export default function Hero() {
  return (
    <section className="hero-section" id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container">
        <div className="hero-content grid-2 animate-fade-in-up" style={{ alignItems: 'center' }}>

          <div className="hero-text-content">
            <span className="subtitle" style={{ color: 'var(--accent-primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px', display: 'block', marginBottom: '1rem' }}>
              Student & Educator
            </span>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1.5rem', lineHeight: '1.1' }}>
              Hi, I'm <br />
              <span className="gradient-text">Vishwas Meena</span>
            </h1>
            <p className="delay-100" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
              A dedicated student and educator with a B.Ed. and an M.A. in Geography, passionate about sharing knowledge.
            </p>

            <div className="hero-actions delay-200" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#about" className="btn btn-primary">
                My Background
                <ArrowRight size={20} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper delay-300" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Pulsing glow background effect */}
            <div className="glow-effect" style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(59,130,246,0) 70%)',
              top: '0',
              left: '0',
              zIndex: '-1',
              animation: 'pulse-glow 4s infinite'
            }}></div>

            <div className="hero-image-container glass-card" style={{
              width: '100%',
              aspectRatio: '1/1',
              maxWidth: '450px',
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
              animation: 'float 6s ease-in-out infinite',
              background: 'linear-gradient(135deg, var(--glass-bg), rgba(59,130,246,0.05))',
              overflow: 'hidden',
              padding: '0',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              border: '2px solid rgba(255,255,255,0.1)'
            }}>
              <img
                src={vishwasImg}
                alt="Viswash Meena"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                className="hover-zoom"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
