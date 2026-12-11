import { Link } from 'react-router-dom';
import { DEFAULT_PROFILE } from '../data/profile.js';

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="cx footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">AM</span>
          <div>
            <p className="footer-name">{DEFAULT_PROFILE.name}</p>
            <p className="footer-sub">Software Engineering Student &amp; Full-Stack Web Developer</p>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/#about" onClick={() => scrollTo('about')}>About</Link>
          <Link to="/#projects" onClick={() => scrollTo('projects')}>Projects</Link>
          <Link to="/#experience" onClick={() => scrollTo('experience')}>Experience</Link>
          <Link to="/#contact" onClick={() => scrollTo('contact')}>Contact</Link>
        </div>

        <div className="footer-meta">
          <div className="footer-socials">
            {DEFAULT_PROFILE.github_url && (
              <a
                href={DEFAULT_PROFILE.github_url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
              </a>
            )}
            <a href={`mailto:${DEFAULT_PROFILE.email}`} aria-label="Email">
              <i className="bi bi-envelope" aria-hidden="true"></i>
            </a>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} <span className="gold">{DEFAULT_PROFILE.name}</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
