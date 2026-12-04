export default function About({ profile }) {
  const facts = [
    { icon: 'bi-geo-alt', label: 'Location', value: profile.location },
    { icon: 'bi-mortarboard', label: 'Education', value: 'Software Engineering, Haramaya University' },
    { icon: 'bi-translate', label: 'Languages', value: 'Afaan Oromo, Amharic, English' },
    { icon: 'bi-envelope', label: 'Email', value: profile.email, link: `mailto:${profile.email}` },
    { icon: 'bi-github', label: 'GitHub', value: 'github.com/Abider4', link: profile.github_url },
    { icon: 'bi-briefcase', label: 'Availability', value: 'Open to internships and junior roles' },
  ].filter((f) => f.value);

  return (
    <section id="about" className="section section-alt">
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">about</p>
          <h2>Who I Am</h2>
        </div>

        <div className="about-grid">
          <div className="about-photo reveal">
            <img src="/assets/img/abider.jpeg" alt="Abider Mifta" loading="lazy" />
          </div>

          <div className="reveal">
            {profile.about.split('\n').filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <ul className="fact-list">
              {facts.map((f) => (
                <li key={f.label}>
                  <i className={`bi ${f.icon}`}></i>
                  <div>
                    <strong>{f.label}</strong>
                    {f.link ? (
                      <a href={f.link} target="_blank" rel="noreferrer">{f.value}</a>
                    ) : (
                      <span>{f.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
