import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { hash: 'about',      label: 'About' },
  { hash: 'skills',     label: 'Skills' },
  { hash: 'experience', label: 'Experience' },
  { hash: 'projects',   label: 'Projects' },
  { hash: 'education',  label: 'Education' },
  { hash: 'contact',    label: 'Contact' },
];

const OBSERVED_IDS = ['hero', ...NAV_ITEMS.map((item) => item.hash)];

function useActiveSection(pathname) {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    if (pathname !== '/') {
      setActive('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    OBSERVED_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return active;
}

export default function Navigation({ profile }) {
  const { pathname } = useLocation();
  const active = useActiveSection(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onOutsideClick = (e) => {
      if (!e.target.closest('.mobile-drawer') && !e.target.closest('.nav-toggle')) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onOutsideClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onOutsideClick);
    };
  }, [open]);

  const handleNavClick = (hash) => {
    if (pathname === '/') {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <header className={`navbar-wrap${scrolled ? ' scrolled' : ''}`}>
      <div className="cx navbar-inner">
        <Link
          to="/#hero"
          className="brand"
          onClick={() => handleNavClick('hero')}
          aria-label={`${profile.name} — Home`}
        >
          <span className="brand-mark" aria-hidden="true">AM</span>
          <span className="brand-text">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">Software Engineer</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.hash}
              to={`/#${item.hash}`}
              className={active === item.hash ? 'active' : ''}
              onClick={() => handleNavClick(item.hash)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          {profile.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noreferrer"
              className="nav-icon-btn"
              aria-label="GitHub profile"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
            </a>
          )}
          <Link
            to="/#contact"
            className="btn btn-gold btn-sm nav-cta"
            onClick={() => handleNavClick('contact')}
          >
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((prev) => !prev)}
          >
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer${open ? ' open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="cx mobile-drawer-inner">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.hash}
              to={`/#${item.hash}`}
              className={active === item.hash ? 'active' : ''}
              onClick={() => handleNavClick(item.hash)}
            >
              <span>{item.label}</span>
              <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
