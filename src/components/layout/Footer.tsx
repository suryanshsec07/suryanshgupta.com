import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { Container } from '../ui/Container';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p className={styles.copy}>
          © {year} {profile.name} · {profile.location}
        </p>

        <div className={styles.links}>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="Suryansh Gupta (suryanshsec07) on GitHub"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="Suryansh Gupta (suryanshsec07) on LinkedIn"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className={styles.iconLink}
            aria-label={`Email ${profile.email}`}
          >
            <Mail size={17} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
