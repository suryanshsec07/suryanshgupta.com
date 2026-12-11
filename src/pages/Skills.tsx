import type { CSSProperties } from 'react';
import { skillCategories } from '../data/skills';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Tag } from '../components/ui/Tag';
import styles from './Skills.module.css';

export function Skills() {
  usePageSeo('skills');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Skills"
          title="Technical Skills"
          description="Cybersecurity tools, programming languages, operating systems, and security domains practiced by Suryansh Gupta (suryanshsec07) across labs and internships."
        />

        <div className={styles.grid}>
          {skillCategories.map((category, idx) => (
            <article
              key={category.id}
              className={`${styles.card} stagger-item`}
              style={{ '--stagger-index': idx + 1 } as CSSProperties}
            >
              <div className={styles.cardTop}>
                <span className={styles.index}>0{idx + 1}</span>
                <h2 className={styles.title}>{category.title}</h2>
              </div>
              <p className={styles.description}>{category.description}</p>
              <div className={styles.tagList}>
                {category.items.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
