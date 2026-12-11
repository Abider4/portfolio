import { EDUCATION } from '../../data/profile.js';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="cx">
        <SectionHeader
          kicker="education"
          title="Education &"
          accent="Training"
          subtitle="Academic software engineering studies paired with intensive practical web development training."
        />

        <div className="edu-grid">
          {EDUCATION.map((item) => (
            <article className="edu-card reveal" key={item.org}>
              <div className="edu-card-top">
                <span className="icon-box icon-box-lg" aria-hidden="true">
                  <i className={`bi ${item.icon || 'bi-mortarboard'}`}></i>
                </span>
                <div>
                  <p className="tl-meta">{item.meta}</p>
                  <h3>{item.role}</h3>
                  <p className="edu-org">{item.org}</p>
                </div>
              </div>

              {item.points && item.points.length > 0 && (
                <ul className="tl-list">
                  {item.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
