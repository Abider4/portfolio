export default function Hero({ profile }) {
  return (
    <section id="hero" className="hero">
      <div className="grid-bg" aria-hidden="true"></div>
      <div className="container-x inner">
        <div className="row g-5 align-items-center" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
          <div style={{ flex: '1 1 420px', minWidth: 280 }}>
            <p className="tag">Hello, I am</p>
            <h1>
              {profile.name.split(' ')[0].toUpperCase()}{' '}
              <span className="accent">{profile.name.split(' ').slice(1).join(' ').toUpperCase()}</span>
            </h1>
            <p className="subtitle">{profile.title}</p>
            <p className="statement">{profile.intro}</p>

            <div className="actions">
              <a href="#projects" className="btn btn-primary">
                Explore My Projects <i className="bi bi-arrow-right"></i>
              </a>
              <a
                href={profile.cv_file ? `/${profile.cv_file}` : '#cv'}
                className="btn btn-ghost"
                download
              >
                <i className="bi bi-download"></i> Download My CV
              </a>
            </div>

            <div className="socials">
              {profile.github_url && (
                <a href={profile.github_url} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <i className="bi bi-github"></i>
                </a>
              )}
              {profile.linkedin_url && (
                <a href={profile.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <i className="bi bi-linkedin"></i>
                </a>
              )}
              <a href={`mailto:${profile.email}`} aria-label="Send email">
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>

          <div style={{ flex: '0 0 auto' }}>
            <div className="photo-wrap">
              <img src="/assets/img/abider.jpeg" alt="Portrait of Abider Mifta" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
