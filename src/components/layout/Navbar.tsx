import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const desktopNavRef = useRef<HTMLElement>(null);
  const hasMeasuredRef = useRef(false);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
    animate: false,
  });

  const updateIndicator = useCallback(() => {
    const navEl = desktopNavRef.current;
    if (!navEl) return;

    const activeEl = navEl.querySelector<HTMLElement>('[aria-current="page"]');
    if (!activeEl) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      hasMeasuredRef.current = true;
      return;
    }

    const nextLeft = activeEl.offsetLeft;
    const nextWidth = activeEl.offsetWidth;
    const shouldAnimate = hasMeasuredRef.current;
    hasMeasuredRef.current = true;

    setIndicator({
      left: nextLeft,
      width: nextWidth,
      visible: true,
      animate: shouldAnimate,
    });
  }, []);

  useLayoutEffect(() => {
    updateIndicator();
  }, [pathname, updateIndicator]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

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

        <nav ref={desktopNavRef} className={styles.desktopNav} aria-label="Primary navigation">
          <span
            aria-hidden="true"
            className={`${styles.navIndicator} ${indicator.animate ? styles.navIndicatorAnimated : ''}`}
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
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
            <span className={`${styles.menuIconWrap} ${menuOpen ? styles.menuIconOpen : ''}`}>
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </span>
          </button>
        </div>
      </Container>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}
      >
        <Container>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {navItems.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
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
    </header>
  );
}
