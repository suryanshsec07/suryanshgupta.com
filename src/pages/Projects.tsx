import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { ProjectCard } from '../components/ui/ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  useDocumentTitle('Projects');

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Projects"
          title="Technical Projects"
          description="Security tools and web application assessment work from personal builds and internship labs."
        />

        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className={styles.moreBox}>
          <div className={styles.moreText}>
            <Github size={18} aria-hidden="true" />
            <span>Additional repositories and ongoing lab scripts are published on GitHub.</span>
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
