import type { CSSProperties } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { ProjectCard } from '../components/ui/ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  usePageSeo('projects');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Projects"
          title="Technical Projects"
          description="Cybersecurity tools and web application security assessment projects by Suryansh Gupta (suryanshsec07) from personal builds and internship labs."
        />

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="stagger-item"
              style={{ '--stagger-index': idx + 1 } as CSSProperties}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div
          className={`${styles.moreBox} stagger-item`}
          style={{ '--stagger-index': projects.length + 1 } as CSSProperties}
        >
          <div className={styles.moreText}>
            <Github size={18} aria-hidden="true" />
            <span>Additional cybersecurity repositories and ongoing lab scripts are published on GitHub under suryanshsec07.</span>
          </div>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moreLink}
          >
            <span>github.com/suryanshsec07</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
