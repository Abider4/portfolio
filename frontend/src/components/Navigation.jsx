import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'bi-house' },
  { to: '/#about', label: 'About', icon: 'bi-person', hash: 'about' },
  { to: '/#skills', label: 'Skills', icon: 'bi-lightning', hash: 'skills' },
  { to: '/#experience', label: 'Experience', icon: 'bi-briefcase', hash: 'experience' },
  { to: '/#projects', label: 'Projects', icon: 'bi-folder2-open', hash: 'projects' },
  { to: '/#services', label: 'Services', icon: 'bi-grid', hash: 'services' },
  { to: '/#contact', label: 'Contact', icon: 'bi-envelope', hash: 'contact' },
];

function useActiveHash() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id || 'home');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['hero', 'about', 'skills', 'experience', 'projects', 'services', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function NavLinks({ active, onNavigate }) {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className={active === (item.hash || 'home') ? 'active' : ''}
          onClick={() => {
            if (window.location.pathname === '/' && item.hash) {
              document.getElementById(item.hash)?.scrollIntoView({ behavior: 'smooth' });
            }
            onNavigate();
          }}
        >
          <i className={`bi ${item.icon}`}></i>
          <span>{item.label}</span>
        </Link>
      ))}
    </>
  );
}

export default function Navigation({ profile }) {
  const active = useActiveHash();
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="sidebar">
        <img className="avatar" src="/assets/img/abider.jpeg" alt={profile.name} />
        <div className="id-block">
          <p className="name">{profile.name}</p>
          <p className="role">Software Engineer</p>
        </div>
        <nav>
          <NavLinks active={active} onNavigate={() => {}} />
        </nav>
        <div className="socials">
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

      <div className="mobile-bar">
        <span className="name">{profile.name}</span>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
      </div>
      <div className="mobile-menu" style={open ? {} : { display: 'none' }}>
        <NavLinks active={active} onNavigate={() => setOpen(false)} />
      </div>
    </>
  );
}
