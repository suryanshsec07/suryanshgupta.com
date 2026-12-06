import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import styles from './NotFound.module.css';

export function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.description}>
          The route you requested does not exist on this portfolio.
        </p>
        <Button to="/" variant="secondary" size="md">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Button>
      </Container>
    </section>
  );
}
