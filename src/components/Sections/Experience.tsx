import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Cybersecurity Intern',
      company: 'Networkwalks IT Solutions & Training',
      location: 'Remote',
      period: 'October 2026 – Present',
      type: 'Ongoing',
      responsibilities: [
        'Currently interning at Networkwalks IT Solutions & Training. I\'m working on building practical cybersecurity skills and getting real industry experience.'
      ]
    },
    {
      title: 'Google Student Ambassador',
      company: 'Google',
      location: 'Remote',
      period: 'May 2026 – October 2026',
      type: 'Internship',
      responsibilities: [
        'Represented Google Gemini on campus and helped students explore its capabilities.',
        'Interacted with students and faculty to introduce them to Google\'s AI tools.',
        'Organized workshops and live demos to showcase what Gemini could do.',
        'Served as a campus point of contact for students interested in Google AI and its applications.'
      ]
    },
    {
      title: 'Cybersecurity Virtual Intern',
      company: 'VOIS (Vodafone Intelligent Solutions) – Edunet Foundation',
      location: 'Remote',
      period: 'March 2026 – April 2026',
      type: 'Internship',
      responsibilities: [
        'Used Nmap to scan networks, find hosts, and map out what was running.',
        'Found open ports and running services in lab environments to identify weak spots.',
        'Captured and analyzed network traffic with Wireshark.',
        'Studied how TCP/IP works and learned to spot unusual traffic patterns.',
        'Tried out browser exploitation using BeEF in a controlled lab.',
        'Learned about client-side attacks and how to defend against them.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title fade-up">
          <span className="section-number">02.</span> Experience
        </h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className={`timeline-item fade-up stagger-${index + 1}`}>
              <div className="card exp-card">
                <div className="exp-header">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <div className="icon-box" style={{ width: 36, height: 36, borderRadius: 8 }}>
                        <Briefcase size={18} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.3 }}>{exp.title}</h3>
                        <p className="text-accent" style={{ fontSize: '0.95rem', fontWeight: 500 }}>{exp.company}</p>
                      </div>
                    </div>
                  </div>
                  <div className="exp-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--accent-primary)', background: 'var(--accent-muted)', padding: '0.2rem 0.75rem', borderRadius: '12px', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                      {exp.type}
                    </span>
                    <span className="code-font text-secondary" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={13} /> {exp.period}
                    </span>
                    <span className="code-font text-secondary" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={13} /> {exp.location}
                    </span>
                  </div>
                </div>

                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {exp.responsibilities.map((task, taskIdx) => (
                    <li key={taskIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                      <span className="text-accent" style={{ marginTop: '0.4rem', fontSize: '0.5rem' }}>◆</span>
                      <span style={{ fontSize: '0.92rem' }}>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
