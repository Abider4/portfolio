import { SKILLS } from '../../data/profile.js';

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
        <div className="sh reveal">
          <p className="kicker">skills</p>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies I work with, organized by area.</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map(group => (
            <div className="skill-card reveal" key={group.group}>
              <div className="skill-card-head">
                <span className="skill-icon-wrap" aria-hidden="true">
                  <i className={`bi ${group.icon}`}></i>
                </span>
                <h3>{group.group}</h3>
              </div>
              <div className="chip-row">
                {group.items.map(item => (
                  <span className="chip" key={item}>
                    <i className={`bi ${SKILL_ICONS[item] || 'bi-code-slash'}`} aria-hidden="true"></i>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
