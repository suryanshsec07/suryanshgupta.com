import type { CSSProperties } from 'react';
import { Award, Shield } from 'lucide-react';
import { achievements, certifications } from '../data/certifications';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import styles from './Certifications.module.css';

export function Certifications() {
  usePageSeo('certifications');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Credentials"
          title="Certifications & Achievements"
          description="Completed cybersecurity courses, certifications, job simulations, and platform achievements by Suryansh Gupta."
        />

        <div className={styles.block}>
          <div className={styles.blockHeader}>
            <Award size={18} aria-hidden="true" />
            <h2>Certifications &amp; Training</h2>
          </div>

          <div className={styles.certGrid}>
            {certifications.map((cert, idx) => (
              <article
                key={cert.id}
                className={`${styles.certCard} stagger-item`}
                style={{ '--stagger-index': idx + 1 } as CSSProperties}
              >
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certIssuer}>{cert.issuer}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <div className={styles.blockHeader}>
            <Shield size={18} aria-hidden="true" />
            <h2>Achievements</h2>
          </div>

          <div className={styles.achievementList}>
            {achievements.map((item, idx) => (
              <article
                key={item.id}
                className={`${styles.achievementRow} stagger-item`}
                style={{ '--stagger-index': idx + certifications.length + 1 } as CSSProperties}
              >
                <div className={styles.achievementMeta}>
                  <span className={styles.achievementContext}>{item.context}</span>
                </div>
                <div>
                  <h3 className={styles.achievementTitle}>{item.title}</h3>
                  <p className={styles.achievementDesc}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
