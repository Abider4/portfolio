import { SKILLS } from '../../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">skills</p>
          <h2>Technical Skills</h2>
          <p>
            Technologies and tools I work with, grouped by area. I list what I
            can genuinely use, without invented proficiency percentages.
          </p>
        </div>

        <div className="row g-4">
          {SKILLS.map((group, gi) => (
            <div
              key={group.group}
              className="skill-group reveal"
              style={{
                flex: gi < 3 ? '1 1 30%' : '1 1 45%',
                minWidth: 300,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '1.5rem',
                margin: 0,
              }}
            >
              <h3>
                <i className={`bi ${group.icon}`}></i> {group.group}
              </h3>
              <div className="chip-row">
                {group.items.map((item) => (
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
