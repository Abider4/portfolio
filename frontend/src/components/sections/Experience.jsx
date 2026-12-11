import { EXPERIENCE } from '../../data/profile.js';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="cx">
        <SectionHeader
          kicker="experience"
          title="Professional"
          accent="Experience"
          subtitle="Real-world internship and development roles delivering production software and client websites."
        />

        <div className="timeline">
          {EXPERIENCE.map((item) => (
            <article className="tl-item reveal" key={item.org}>
              <div className="tl-marker" aria-hidden="true"></div>
              <div className="tl-card">
                <div className="tl-head">
                  <div>
                    <p className="tl-meta">{item.meta}</p>
                    <h3>{item.role}</h3>
                    <p className="tl-org">{item.org}</p>
                  </div>
                </div>

                {item.points && item.points.length > 0 && (
                  <ul className="tl-list">
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}

                {item.tech && item.tech.length > 0 && (
                  <div className="tl-tags">
                    {item.tech.map((tech) => (
                      <span className="tl-tag" key={tech}>{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
