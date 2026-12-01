const SKILLS_LEFT = [
  { name: 'HTML', value: 100 },
  { name: 'CSS', value: 90 },
  { name: 'JavaScript', value: 5 },
];

const SKILLS_RIGHT = [
  { name: 'PHP', value: 3 },
  { name: 'WordPress/CMS', value: 4 },
  { name: 'Photoshop', value: 25 },
];

function SkillBar({ name, value }) {
  return (
    <div className="progress">
      <span className="skill">
        <span>{name}</span> <i className="val">{value}%</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${value}%` }}
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills section light-background">
      <div className="container section-title">
        <h2>Skills</h2>
        <p>Those are the skills I have mastered</p>
      </div>
      <div className="container">
        <div className="row skills-content">
          <div className="col-lg-6">
            {SKILLS_LEFT.map((s) => <SkillBar key={s.name} {...s} />)}
          </div>
          <div className="col-lg-6">
            {SKILLS_RIGHT.map((s) => <SkillBar key={s.name} {...s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
