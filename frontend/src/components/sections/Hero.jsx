export default function Hero({ profile }) {
  const nameParts = profile.name.split(' ');

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="cx hero-inner">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow hero-stagger-1">
              <span className="hero-dot" aria-hidden="true"></span>
              Software Engineer &amp; Full-Stack Web Developer
            </p>

            <h1 className="hero-stagger-2">
              {nameParts[0]}{' '}
              <span className="gold">{nameParts.slice(1).join(' ')}</span>
            </h1>

            <p className="hero-headline hero-stagger-3">
              Software Engineering student building web applications, REST APIs, and database-driven systems.
            </p>

            <p className="hero-statement hero-stagger-4">
              {profile.intro} Working across React, JavaScript, Node.js, Python, C++, and MySQL
              while studying Software Engineering at Haramaya University.
            </p>

            <div className="hero-actions hero-stagger-5">
              <a
                href="#projects"
                className="btn btn-gold"
                onClick={(e) => scrollToSection(e, 'projects')}
              >
                View My Work <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => scrollToSection(e, 'contact')}
              >
                <i className="bi bi-envelope" aria-hidden="true"></i> Contact Me
              </a>
            </div>

            <div className="hero-meta hero-stagger-6">
              <div className="hero-socials">
                {profile.github_url && (
                  <a href={profile.github_url} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <i className="bi bi-github" aria-hidden="true"></i>
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedin_url && (
                  <a href={profile.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <i className="bi bi-linkedin" aria-hidden="true"></i>
                    <span>LinkedIn</span>
                  </a>
                )}
                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <i className="bi bi-envelope" aria-hidden="true"></i>
                  <span>Email</span>
                </a>
              </div>
              <span className="hero-location">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
                {profile.location}
              </span>
            </div>
          </div>

          <div className="hero-visual hero-stagger-3">
            <div className="hero-frame">
              <img
                src="/assets/img/hero-artwork.webp"
                srcSet="/assets/img/hero-artwork-480.webp 480w, /assets/img/hero-artwork.webp 864w"
                sizes="(max-width: 430px) 92vw, 390px"
                alt="Minimalist obsidian and brushed gold geometric sculpture representing Abider Mifta's software engineering portfolio"
                width="864"
                height="1152"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
              <div className="hero-frame-caption">
                <span>Full-Stack Engineering</span>
                <span className="gold-sep" aria-hidden="true"></span>
                <span>Web &amp; Systems</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
