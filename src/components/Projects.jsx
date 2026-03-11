import React from 'react';
import { ExternalLink, Github, Folder, Book, GraduationCap, Map } from 'lucide-react';
import vishwasExpImg1 from '../assets/vishwas-1.jpg';
import vishwasExpImg2 from '../assets/vishwas-2.jpg';
import vishwasExpImg3 from '../assets/vishwas-3.jpg';

const projects = [
  {
    title: 'Private College Teaching',
    desc: '2 years of experience as an educator, delivering engaging lectures and mentoring students in higher education.',
    tech: ['Teaching', 'Mentoring', 'Public Speaking'],
    image: vishwasExpImg1
  },
  {
    title: 'M.A. Geography Thesis',
    desc: 'Comprehensive research and fieldwork focusing on modern geographical phenomena and environmental impact.',
    tech: ['Research', 'Fieldwork', 'Data Analysis'],
    image: vishwasExpImg2
  },
  {
    title: 'B.Ed. Practicum',
    desc: 'Applied pedagogical theories in real classroom settings, developing interactive lesson plans and educational psychology approaches.',
    tech: ['Pedagogy', 'Lesson Planning', 'Psychology'],
    image: vishwasExpImg3
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: 'var(--glass-bg)' }}>
      <div className="container">

        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Folder className="text-accent-primary" /> Experience & Academics
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--accent-secondary)', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>

        <div className="grid-3 animate-fade-in-up delay-100">
          {projects.map((project, idx) => (
            <div key={idx} className="glass-card project-card" style={{ display: 'flex', flexDirection: 'column' }}>

              <div className="project-image" style={{
                width: '100%',
                height: '180px',
                background: 'var(--glass-border)',
                borderRadius: '0.75rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {project.image ? (
                  <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ color: 'var(--text-secondary)' }}>[ Project Image ]</span>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  {project.desc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tech.map(t => (
                    <span key={t} style={{
                      fontSize: '0.75rem',
                      padding: '0.2rem 0.6rem',
                      background: 'rgba(59, 130, 246, 0.1)',
                      color: 'var(--accent-primary)',
                      borderRadius: '99px',
                      fontWeight: '500'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>


            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
