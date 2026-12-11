import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { Tag } from './Tag';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.metaGroup}>
          <span className={styles.category}>{project.category}</span>
          <span className={styles.context}>{project.context}</span>
        </div>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconLink}
          aria-label={`View ${project.title} repository on GitHub`}
        >
          <Github size={16} aria-hidden="true" />
          <span>Repository</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.description}>{project.description}</p>

      {project.image && (
        <div className={styles.previewFrame}>
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className={styles.previewImage}
          />
        </div>
      )}

      <ul className={styles.highlights}>
        {project.highlights.map((item) => (
          <li key={item} className={styles.highlightItem}>
            {item}
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <div className={styles.tagGroup} aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <Tag key={tech} label={tech} variant="accent" />
          ))}
        </div>
        <div className={styles.tagGroup} aria-label="Relevant skills">
          {project.skills.map((skill) => (
            <Tag key={skill} label={skill} />
          ))}
        </div>
      </div>
    </article>
  );
}
