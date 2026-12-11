import SectionHeader from '../ui/SectionHeader.jsx';

export default function About({ profile }) {
  const pillars = [
    {
      icon: 'bi-mortarboard',
      label: 'University Study',
      title: 'Haramaya University',
      desc: 'Pursuing a degree in Software Engineering with a focus on software design, algorithms, and relational database systems.',
    },
    {
      icon: 'bi-code-square',
      label: 'Practical Training',
      title: 'Evangadi Tech',
      desc: 'Trained in full-stack website development, bridging responsive frontend interfaces with structured backend APIs.',
    },
    {
      icon: 'bi-briefcase',
      label: 'Industry Experience',
      title: 'Mesob & Stepping Stone',
      desc: 'Built enterprise HRMS dashboards and REST API integrations as an intern, plus responsive client websites.',
    },
    {
      icon: 'bi-geo-alt',
      label: 'Location & Connect',
      title: profile.location,
      desc: 'Languages: Afaan Oromo, Amharic, English. Open to internships and junior software developer roles.',
      link: profile.github_url,
      linkLabel: 'github.com/Abider4',
    },
  ];

  return (
    <section id="about" className="section section-alt">
      <div className="cx">
        <SectionHeader
          kicker="about"
          title="Background &"
          accent="Focus"
          subtitle="A software engineering student focused on building reliable, maintainable web applications from interface to database."
        />

        <div className="about-layout">
          <div className="about-narrative reveal">
            <p>
              I&apos;m <strong>{profile.name}</strong>, a Software Engineering student and Full-Stack
              Web Developer at <strong>Haramaya University</strong> from {profile.location}. My
              foundation combines formal software engineering study with hands-on web development
              training at <strong>Evangadi Tech</strong>.
            </p>
            <p>
              I work across the full stack with <strong>React</strong>,{' '}
              <strong>JavaScript</strong>, <strong>Node.js</strong>, and <strong>MySQL</strong>—alongside{' '}
              <strong>Python</strong>, <strong>C++</strong>, and <strong>Java</strong>—to build
              responsive interfaces, REST APIs, and database-driven software systems.
            </p>
            <p>
              Through my internship at <strong>Mesob One Step Center</strong> and client web work at{' '}
              <strong>Stepping Stone Advertising</strong>, I&apos;ve gained practical experience
              shipping production features, collaborating with engineering teams, and solving
              everyday operational problems with software.
            </p>

            <div className="about-quick-links">
              <a href={`mailto:${profile.email}`} className="about-link-pill">
                <i className="bi bi-envelope" aria-hidden="true"></i>
                <span>{profile.email}</span>
              </a>
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="about-link-pill"
                >
                  <i className="bi bi-github" aria-hidden="true"></i>
                  <span>github.com/Abider4</span>
                </a>
              )}
            </div>
          </div>

          <div className="about-pillars">
            {pillars.map((pillar) => (
              <article className="pillar-card reveal" key={pillar.label}>
                <div className="pillar-head">
                  <span className="icon-box" aria-hidden="true">
                    <i className={`bi ${pillar.icon}`}></i>
                  </span>
                  <span className="pillar-label">{pillar.label}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                {pillar.link && (
                  <a
                    href={pillar.link}
                    target="_blank"
                    rel="noreferrer"
                    className="pillar-link"
                  >
                    {pillar.linkLabel} <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
