import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects.js';

const STATUS_LABEL = {
  completed:   'Completed',
  in_progress: 'In Progress',
  proposed:    'Proposed',
};

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <Link to={`/project/${project.slug}`} className="pc-thumb" aria-label={`View ${project.title}`}>
        {project.image
          ? <img src={project.image} alt={project.title} loading="lazy" />
          : <i className="bi bi-folder2-open no-img"></i>
        }
      </Link>
      <div className="pc-body">
        <p className="pc-cat">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="pc-desc">{project.short_description}</p>
        <div className="chip-row">
          {(project.technologies || []).slice(0, 4).map(t => (
            <span className="chip" key={t}>{t}</span>
          ))}
          {(project.technologies || []).length > 4 && (
            <span className="chip">+{project.technologies.length - 4}</span>
          )}
        </div>
        <div className="pc-foot">
          <span className={`badge badge-${project.status}`}>
            {STATUS_LABEL[project.status] || project.status}
          </span>
          <Link to={`/project/${project.slug}`} className="btn btn-outline btn-sm">
            View Details <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const visible = PROJECTS.filter(p => p.visible !== false);

  return (
    <section id="projects" className="section">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">projects</p>
          <h2>Selected <span>Work</span></h2>
          <p>Projects I have contributed to or built, with an honest account of my role and each project's status.</p>
        </div>

        {visible.length === 0 ? (
          <div className="state-box">
            <i className="bi bi-folder2-open"></i>
            No projects published yet. Check back soon.
          </div>
        ) : (
          <div className="project-grid">
            {visible.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
