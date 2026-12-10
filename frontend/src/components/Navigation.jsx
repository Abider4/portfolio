import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  { hash: 'hero',       label: 'Home',       icon: 'bi-house' },
  { hash: 'about',      label: 'About',      icon: 'bi-person' },
  { hash: 'skills',     label: 'Skills',     icon: 'bi-lightning-charge' },
  { hash: 'experience', label: 'Experience', icon: 'bi-briefcase' },
  { hash: 'projects',   label: 'Projects',   icon: 'bi-folder2-open' },
  { hash: 'services',   label: 'Services',   icon: 'bi-grid-1x2' },
  { hash: 'contact',    label: 'Contact',    icon: 'bi-envelope' },
];

function useActiveSection() {
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const ids = NAV_ITEMS.map(n => n.hash);
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return active;
}

function NavLinks({ active, onNavigate }) {
  const scrollTo = (hash) => {
    if (window.location.pathname === '/') {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
    onNavigate();
  };
  return (
    <>
      {NAV_ITEMS.map(item => (
        <Link
          key={item.hash}
          to={`/#${item.hash}`}
          className={active === item.hash ? 'active' : ''}
          onClick={() => scrollTo(item.hash)}
        >
          <i className={`bi ${item.icon}`}></i>
          <span>{item.label}</span>
        </Link>
      ))}
    </>
  );
}

export default function Navigation({ profile }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  // Close drawer on outside click
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (!e.target.closest('.mobile-drawer') && !e.target.closest('.tb-btn')) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const nameParts = profile.name.split(' ');

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="sidebar">
        <div className="avatar-wrap">
          <img className="avatar" src="/assets/img/profile.png" alt={profile.name} />
        </div>
        <div className="id-block">
          <p className="name">{profile.name}</p>
          <p className="role">Software Engineer</p>
        </div>
        <nav>
          <NavLinks active={active} onNavigate={() => {}} />
        </nav>
        <div className="s-socials">
          {profile.github_url && (
            <a href={profile.github_url} target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="bi bi-github"></i>
            </a>
          )}
          {profile.linkedin_url && (
            <a href={profile.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="bi bi-linkedin"></i>
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <i className="bi bi-envelope"></i>
          </a>
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="topbar">
        <span className="tb-name">
          {nameParts[0]} <span>{nameParts.slice(1).join(' ')}</span>
        </span>
        <button
          className="tb-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div className={`mobile-drawer${open ? ' open' : ''}`} role="navigation">
        <NavLinks active={active} onNavigate={() => setOpen(false)} />
      </div>
    </>
  );
}
