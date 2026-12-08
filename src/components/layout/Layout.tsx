import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div key={`bar-${pathname}`} className={styles.routeProgress} aria-hidden="true" />
      <Navbar />
      <main id="main-content" className={styles.main}>
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
