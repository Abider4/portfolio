export default function About({ profile }) {
  const facts = [
    { icon: 'bi-geo-alt',    label: 'Location',     value: profile.location },
    { icon: 'bi-mortarboard',label: 'Education',    value: 'Software Engineering, Haramaya University' },
    { icon: 'bi-translate',  label: 'Languages',    value: 'Afaan Oromo, Amharic, English' },
    { icon: 'bi-envelope',   label: 'Email',        value: profile.email,          link: `mailto:${profile.email}` },
    { icon: 'bi-github',     label: 'GitHub',       value: 'github.com/Abider4',   link: profile.github_url },
    { icon: 'bi-briefcase',  label: 'Availability', value: 'Open to internships & junior roles' },
  ].filter(f => f.value);

  return (
    <section id="about" className="section section-alt">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">about</p>
          <h2>Who I <span>Am</span></h2>
        </div>

        <div className="about-layout">
          <div className="about-img-wrap reveal">
            <img src="/assets/img/profile.png" alt="Abider Mifta" loading="lazy" />
          </div>

          <div className="about-text reveal">
            {profile.about.split('\n').filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="fact-grid">
              {facts.map(f => (
                <div className="fact-item" key={f.label}>
                  <i className={`bi ${f.icon}`}></i>
                  <div>
                    <span className="fi-label">{f.label}</span>
                    {f.link
                      ? <a href={f.link} className="fi-val" target="_blank" rel="noreferrer">{f.value}</a>
                      : <span className="fi-val">{f.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
