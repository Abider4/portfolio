import { EXPERIENCE, EDUCATION } from '../../data/profile.js';

function TimelineItem({ meta, role, org, points, tech }) {
  return (
    <div className="tl-item">
      <p className="tl-meta">{meta}</p>
      <h4>{role}</h4>
      <p className="tl-org">{org}</p>
      {points && points.length > 0 && (
        <ul>
          {points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      )}
      {tech && tech.length > 0 && (
        <div className="tl-tags">
          {tech.map(t => <span className="tl-tag" key={t}>{t}</span>)}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">experience</p>
          <h2>Experience &amp; <span>Education</span></h2>
          <p>My background represented accurately — an internship, professional work, and ongoing study.</p>
        </div>

        <div className="exp-layout">
          <div className="reveal">
            <h3 className="col-label">Professional Experience</h3>
            <div className="timeline">
              {EXPERIENCE.map(e => <TimelineItem key={e.org} {...e} />)}
            </div>
          </div>
          <div className="reveal">
            <h3 className="col-label">Education</h3>
            <div className="timeline">
              {EDUCATION.map(e => <TimelineItem key={e.org} {...e} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
