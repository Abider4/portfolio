export default function Hero({ profile }) {
  const nameParts = profile.name.split(' ');

  return (
    <section id="hero" className="hero section">
      <div className="cx inner">
        <div className="hero-layout">

          {/* Text side */}
          <div>
            <p className="hero-tag">Hello, I am</p>
            <h1>
              {nameParts[0]}{' '}
              <span className="gold">{nameParts.slice(1).join(' ')}</span>
            </h1>
            <p className="hero-title">
              Software Engineer &nbsp;·&nbsp; Full-Stack Web Developer
            </p>
            <p className="hero-statement">{profile.intro}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-gold"
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore My Projects <i className="bi bi-arrow-right"></i>
              </a>
              <a
                href={`/${profile.cv_file || 'cv.pdf'}`}
                className="btn btn-outline"
                download
              >
                <i className="bi bi-download"></i> Download CV
              </a>
            </div>

            <div className="hero-socials">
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
          </div>

          {/* Photo side */}
          <div className="photo-wrap">
            <img src="/assets/img/profile.png" alt={`Portrait of ${profile.name}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
