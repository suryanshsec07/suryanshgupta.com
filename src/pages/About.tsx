import type { CSSProperties } from 'react';
import { Download, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import styles from './About.module.css';

export function About() {
  usePageSeo('about');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="About"
          title="Background & Focus"
          description="Suryansh Gupta (suryanshsec07) — B.Tech Information Technology student at Ajay Kumar Garg Engineering College (AKGEC) focused on network security, web vulnerability testing, and defensive fundamentals."
        />

        <div className={styles.layout}>
          <div className={styles.narrative}>
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`${styles.paragraph} stagger-item`}
                style={{ '--stagger-index': idx + 1 } as CSSProperties}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className={styles.sidebar} aria-label="Education and focus details">
            <div
              className={`${styles.card} stagger-item`}
              style={{ '--stagger-index': 2 } as CSSProperties}
            >
              <div className={styles.cardHeading}>
                <GraduationCap size={18} aria-hidden="true" />
                <h2>Education</h2>
              </div>
              <p className={styles.degree}>{profile.education.degree}</p>
              <p className={styles.institution}>{profile.education.institution}</p>
              <div className={styles.metaList}>
                <span className={styles.metaItem}>{profile.education.duration}</span>
                <span className={styles.metaItem}>
                  <MapPin size={13} aria-hidden="true" />
                  <span>{profile.education.location}</span>
                </span>
              </div>
            </div>

            <div
              className={`${styles.card} stagger-item`}
              style={{ '--stagger-index': 3 } as CSSProperties}
            >
              <div className={styles.cardHeading}>
                <ShieldCheck size={18} aria-hidden="true" />
                <h2>Areas of Focus</h2>
              </div>
              <ul className={styles.focusList}>
                {profile.about.focusAreas.map((area) => (
                  <li key={area} className={styles.focusItem}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <Button
              href={profile.resumePath}
              download="Suryansh_Gupta_Resume.pdf"
              variant="secondary"
              size="md"
              className={styles.resumeBtn}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </Button>
          </aside>
        </div>
      </Container>
    </section>
  );
}
