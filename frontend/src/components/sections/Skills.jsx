import { SKILLS } from '../../data/profile.js';
import SectionHeader from '../ui/SectionHeader.jsx';

const SKILL_ICONS = {
  HTML5: 'bi-filetype-html',
  CSS3: 'bi-filetype-css',
  JavaScript: 'bi-filetype-js',
  'React.js': 'bi-filetype-jsx',
  Bootstrap: 'bi-bootstrap',
  'Node.js': 'bi-terminal',
  'Express.js': 'bi-hdd-network',
  'REST API Development': 'bi-diagram-3',
  'Backend Architecture': 'bi-server',
  'C++': 'bi-cpu',
  Python: 'bi-filetype-py',
  Java: 'bi-filetype-java',
  MySQL: 'bi-database',
  SQL: 'bi-filetype-sql',
  'Relational Database Design': 'bi-table',
  Git: 'bi-git',
  GitHub: 'bi-github',
  'VS Code': 'bi-code-square',
  Postman: 'bi-send',
  Docker: 'bi-box-seam',
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="cx">
        <SectionHeader
          kicker="skills"
          title="Technical"
          accent="Skills"
          subtitle="Technologies and tools I use to design, build, and ship software systems."
        />

        <div className="skills-grid">
          {SKILLS.map((group) => (
            <article className="skill-card reveal" key={group.group}>
              <div className="skill-card-head">
                <span className="icon-box" aria-hidden="true">
                  <i className={`bi ${group.icon}`}></i>
                </span>
                <h3>{group.group}</h3>
              </div>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    <i className={`bi ${SKILL_ICONS[item] || 'bi-code-slash'}`} aria-hidden="true"></i>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
