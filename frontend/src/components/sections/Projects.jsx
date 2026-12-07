import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects.js';

const STATUS_LABEL = {
  completed: 'Completed',
  in_progress: 'In Progress',
  proposed: 'Proposed',
};

function ProjectCard({ project }) {
  return (
    <article className="card project-card reveal">
      <Link
        to={`/project/${project.slug}`}
        className="thumb"
        aria-label={`View ${project.title} details`}
      >
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <i className="bi bi-folder2-open" style={{ fontSize: '2rem' }}></i>
        )}
      </Link>

      <div className="body">
        <p className="cat">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.short_description}</p>

        <div className="chip-row" style={{ gap: '0.4rem' }}>
          {(project.technologies || []).slice(0, 4).map((t) => (
            <span className="chip" key={t}>{t}</span>
          ))}
          {(project.technologies || []).length > 4 && (
            <span className="chip" style={{ color: 'var(--muted)' }}>
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="foot">
          <span className={`badge badge-${project.status}`}>
            {STATUS_LABEL[project.status] || project.status}
          </span>
          <Link to={`/project/${project.slug}`} className="btn btn-ghost btn-sm link-arrow">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const visible = PROJECTS.filter((p) => p.visible !== false);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">projects</p>
          <h2>Selected Work</h2>
          <p>
            Projects I have contributed to or built, with an honest account of
            my role and each project's real status.
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="state-box">
            <i className="bi bi-folder2-open"></i>
            No projects have been published yet. Check back soon.
          </div>
        ) : (
          <div className="project-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
