import React from 'react';
import { BookOpen, GraduationCap, Map, Users, Sparkles } from 'lucide-react';

const skills = [
  { name: 'M.A. Geography', icon: <Map className="text-blue-500" />, desc: 'Master of Arts in Geography, exploring and understanding the world.' },
  { name: 'B.Ed. Graduate', icon: <GraduationCap className="text-purple-500" />, desc: 'Bachelor of Education, trained in modern pedagogy and teaching methods.' },
  { name: 'Teaching Experience', icon: <Users className="text-green-500" />, desc: '2 years of hands-on teaching experience at a private college.' },
  { name: 'Lifelong Learner', icon: <BookOpen className="text-red-500" />, desc: 'A passionate student always eager to expand my knowledge horizon.' }
];

export default function About() {
  return (
    <section id="about" className="section relative">
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles className="text-accent-secondary" /> About Me
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--accent-primary)', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          
          <div className="about-text glass-card animate-fade-in-up delay-100">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--accent-secondary)' }}>
              Who is Vishwas Meena?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              I am a dedicated student and educator with a strong academic background. I have successfully completed my Bachelor of Education (B.Ed.) as well as my Master of Arts (M.A.) in Geography.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Beyond being a student, I am deeply passionate about teaching. I have 2 years of valuable experience teaching at a private college, where I loved mentoring students and fostering an engaging learning environment.
            </p>
            
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '2rem', color: 'var(--accent-primary)' }}>2+</h4>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Years Teaching</span>
              </div>
              <div>
                <h4 style={{ fontSize: '2rem', color: 'var(--accent-primary)' }}>2</h4>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Degrees Completed</span>
              </div>
            </div>
          </div>

          <div className="skills-grid grid-2 animate-fade-in-up delay-200">
            {skills.map((skill, index) => (
              <div key={index} className="glass-card flex-col" style={{ padding: '1.5rem', height: '100%' }}>
                <div style={{ 
                  background: 'var(--glass-border)', 
                  width: '50px', 
                  height: '50px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  marginBottom: '1rem' 
                }}>
                  {skill.icon}
                </div>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{skill.name}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{skill.desc}</p>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
