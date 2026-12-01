import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: 'bi-house' },
  { id: 'about', label: 'About', icon: 'bi-person' },
  { id: 'resume', label: 'Resume', icon: 'bi-file-earmark-text' },
  { id: 'portfolio', label: 'Portfolio', icon: 'bi-images' },
  { id: 'contact', label: 'Contact', icon: 'bi-envelope' },
];

export default function Header() {
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header id="header" className="header dark-background d-flex flex-column">
      <i
        className="header-toggle d-xl-none bi bi-list"
        onClick={() => setMobileOpen((o) => !o)}
        role="button"
      />

      <div className="profile-img">
        <img src="/assets/img/abider.jpeg" alt="Abyder Mifta" className="img-fluid rounded-circle" />
      </div>

      <a href="#hero" className="logo d-flex align-items-center justify-content-center">
        <h1 className="sitename">Abyder Mifta</h1>
      </a>

      <div className="social-links text-center">
        <a href="#" className="twitter"><i className="bi bi-twitter-x"></i></a>
        <a href="https://facebook.com/Abider Mifta" className="facebook"><i className="bi bi-facebook"></i></a>
        <a href="https://instagram.com/abider_mifta" className="instagram"><i className="bi bi-instagram"></i></a>
        <a href="#" className="google-plus"><i className="bi bi-skype"></i></a>
        <a href="https://www.linkedin.com/in/Abider mifta" className="linkedin"><i className="bi bi-linkedin"></i></a>
      </div>

      <nav id="navmenu" className={`navmenu ${mobileOpen ? 'mobile-nav-open' : ''}`}>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'active' : ''}
                onClick={() => setMobileOpen(false)}
              >
                <i className={`bi ${item.icon} navicon`}></i> {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
