import React from 'react';
import { Instagram, MessageCircle, Ghost, Heart, Share2 } from 'lucide-react';

export default function Contact() {
  const socialLinks = [
    { 
      name: 'WhatsApp', 
      icon: <MessageCircle size={24} />, 
      handle: '+91 XXX XXX XXXX', 
      url: 'https://wa.me/yournumber',
      color: '#25D366'
    },
    { 
      name: 'Instagram', 
      icon: <Instagram size={24} />, 
      handle: '@your_insta', 
      url: 'https://instagram.com/your_insta',
      color: '#E4405F'
    },
    { 
      name: 'Snapchat', 
      icon: <Ghost size={24} />, 
      handle: 'your_snap', 
      url: 'https://snapchat.com/add/your_snap',
      color: '#FFFC00'
    }
  ];

  return (
    <footer id="contact" className="section relative" style={{ paddingBottom: '2rem' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Share2 className="text-accent-primary" /> Get In Touch
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--accent-secondary)', margin: '0 auto', borderRadius: '2px' }}></div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem', fontSize: '1.1rem', maxWidth: '600px', margin: '1.5rem auto 0 auto' }}>
            Feel free to connect with me through any of the platforms below. I'm always happy to chat!
          </p>
        </div>

        <div className="grid-3 animate-fade-in-up delay-100" style={{ marginBottom: '4rem' }}>
          {socialLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card" 
              style={{ 
                textAlign: 'center', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '1rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ 
                color: link.color, 
                background: `${link.color}15`, 
                padding: '1rem', 
                borderRadius: '1rem' 
              }}>
                {link.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{link.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{link.handle}</p>
              </div>
            </a>
          ))}
        </div>

        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          gap: '1.5rem',
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '2rem'
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Designed & Built with <Heart size={14} style={{ color: '#ef4444' }} /> by Vishwas Meena
          </p>
        </div>
      </div>
    </footer>
  );
}
