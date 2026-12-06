import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <NavLink to="/" className={styles.brand} aria-label={`${profile.name} — Home`}>
          <span className={styles.monogram} aria-hidden="true">
            {profile.initials}
          </span>
          <span className={styles.brandName}>{profile.name}</span>
        </NavLink>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ''}`.trim()
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button
            href={profile.resumePath}
            download="Suryansh_Gupta_Resume.pdf"
            variant="ghost"
            size="sm"
            className={styles.desktopResume}
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </Button>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div id="mobile-navigation" className={styles.mobileDrawer}>
          <Container>
            <nav className={styles.mobileNav} aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `${styles.mobileLink} ${isActive ? styles.mobileActiveLink : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className={styles.mobileResumeWrap}>
                <Button
                  href={profile.resumePath}
                  download="Suryansh_Gupta_Resume.pdf"
                  variant="secondary"
                  size="md"
                  className={styles.mobileResumeBtn}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
