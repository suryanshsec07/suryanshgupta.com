import type { CSSProperties } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Tag } from '../components/ui/Tag';
import styles from './Experience.module.css';

export function Experience() {
  usePageSeo('experience');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Experience"
          title="Internships & Roles"
          description="Cybersecurity internships, campus leadership programs, and AKGEC mentoring experience of Suryansh Gupta."
        />

        <div className={styles.timeline}>
          {experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className={`${styles.row} stagger-item`}
              style={{ '--stagger-index': idx + 1 } as CSSProperties}
            >
              <div className={styles.metaColumn}>
                <div className={styles.durationRow}>
                  {exp.isCurrent && <span className={styles.activeDot} aria-hidden="true" />}
                  <span className={styles.duration}>{exp.duration}</span>
                </div>
                <div className={styles.locationRow}>
                  <MapPin size={13} aria-hidden="true" />
                  <span>{exp.location}</span>
                </div>
                <span className={styles.typeBadge}>{exp.type}</span>
              </div>

              <div className={styles.detailCard}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.role}>{exp.role}</h2>
                    <p className={styles.organization}>{exp.organization}</p>
                  </div>
                  <Briefcase size={18} className={styles.cardIcon} aria-hidden="true" />
                </div>

                <ul className={styles.responsibilities}>
                  {exp.responsibilities.map((item) => (
                    <li key={item} className={styles.responsibilityItem}>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={styles.toolsRow} aria-label="Relevant tools and focus areas">
                  {exp.tools.map((tool) => (
                    <Tag key={tool} label={tool} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
