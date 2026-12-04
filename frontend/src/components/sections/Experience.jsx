import { EXPERIENCE, EDUCATION } from '../../data/profile.js';

function TimelineItem({ meta, role, org, points, tech }) {
  return (
    <div className="timeline-item">
      <p className="meta">{meta}</p>
      <h3>{role}</h3>
      <p className="org">{org}</p>
      {points.length > 0 && (
        <ul>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      )}
      {tech && tech.length > 0 && (
        <div className="tech-line">
          {tech.map((t) => (
            <span className="tech-tag" key={t}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">experience</p>
          <h2>Experience &amp; Education</h2>
          <p>
            My background represented accurately: an internship, professional
            website work, and ongoing software engineering study.
          </p>
        </div>

        <div className="row g-5" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
          <div className="reveal" style={{ flex: '1 1 400px', minWidth: 300 }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
              PROFESSIONAL EXPERIENCE
            </h3>
            <div className="timeline">
              {EXPERIENCE.map((e) => (
                <TimelineItem key={e.org} {...e} />
              ))}
            </div>
          </div>

          <div className="reveal" style={{ flex: '1 1 400px', minWidth: 300 }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
              EDUCATION
            </h3>
            <div className="timeline">
              {EDUCATION.map((e) => (
                <TimelineItem key={e.org} {...e} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
