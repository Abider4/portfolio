import { SKILLS } from '../../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">skills</p>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies I work with, organized by area. No invented proficiency percentages.</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map(group => (
            <div className="skill-card reveal" key={group.group}>
              <div className="skill-card-head">
                <i className={`bi ${group.icon}`}></i>
                <h3>{group.group}</h3>
              </div>
              <div className="chip-row">
                {group.items.map(item => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
