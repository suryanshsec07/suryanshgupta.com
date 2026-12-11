import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, MapPin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile } from '../data/profile';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import styles from './Home.module.css';

const quickSections = [
  {
    index: '01',
    title: 'Technical Projects',
    summary: 'Python port scanner tooling and authorized web application security testing.',
    to: '/projects',
  },
  {
    index: '02',
    title: 'Experience',
    summary: 'Cybersecurity internships across reconnaissance, traffic analysis, and web security.',
    to: '/experience',
  },
  {
    index: '03',
    title: 'Technical Skills',
    summary: 'Nmap, Wireshark, Kali Linux, Python, and core defensive security concepts.',
    to: '/skills',
  },
];

export function Home() {
  usePageSeo('home');

  return (
    <div className={styles.page}>
      <section className={styles.heroSection}>
        <div className={styles.gridBackdrop} aria-hidden="true" />
        <Container className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{profile.eyebrow}</span>
            </div>

            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.headline}>{profile.headline}</p>
            <p className={styles.intro}>{profile.homeIntro}</p>

            <div className={styles.ctaGroup}>
              <Button to="/projects" variant="primary" size="md">
                <span>View Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                <span>Contact Me</span>
              </Button>
            </div>

            <div className={styles.metaRow}>
              <div className={styles.socialLinks}>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Suryansh Gupta (suryanshsec07) on GitHub"
                >
                  <Github size={18} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Suryansh Gupta (suryanshsec07) on LinkedIn"
                >
                  <Linkedin size={18} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <span className={styles.location}>
                <MapPin size={14} aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </div>

          <div className={styles.portraitColumn}>
            <div className={styles.portraitFrame}>
              <span className={`${styles.corner} ${styles.topLeft}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.topRight}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.bottomLeft}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.bottomRight}`} aria-hidden="true" />

              <img
                src={profilePhoto}
                alt="Suryansh Gupta (suryanshsec07) — Cybersecurity and Information Technology Student"
                width={460}
                height={575}
                decoding="async"
                className={styles.portraitImage}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.indexSection} aria-label="Portfolio overview">
        <Container>
          <div className={styles.indexGrid}>
            {quickSections.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                className={`${styles.indexCard} stagger-item`}
                style={{ '--stagger-index': idx + 2 } as CSSProperties}
              >
                <div className={styles.indexTop}>
                  <span className={styles.indexNumber}>{item.index}</span>
                  <ArrowRight size={16} className={styles.indexArrow} aria-hidden="true" />
                </div>
                <h2 className={styles.indexTitle}>{item.title}</h2>
                <p className={styles.indexSummary}>{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
