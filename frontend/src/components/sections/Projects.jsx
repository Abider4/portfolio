import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects.js';
import SectionHeader from '../ui/SectionHeader.jsx';

const STATUS_LABEL = {
  completed:   'Completed',
  in_progress: 'In Progress',
  proposed:    'Proposed',
};

function ProjectBlueprint({ category }) {
  return (
    <div className="pc-blueprint" aria-hidden="true">
      <div className="pc-blueprint-grid">
        <span className="bp-block bp-active"></span>
        <span className="bp-block"></span>
        <span className="bp-block bp-gold"></span>
        <span className="bp-block"></span>
        <span className="bp-block bp-gold"></span>
        <span className="bp-block bp-active"></span>
        <span className="bp-block"></span>
        <span className="bp-block"></span>
        <span className="bp-block bp-active"></span>
        <span className="bp-block bp-gold"></span>
        <span className="bp-block"></span>
        <span className="bp-block"></span>
      </div>
      <span className="pc-blueprint-tag">
        <i className="bi bi-calendar3-week"></i> {category}
      </span>
    </div>
  );
}

function ProjectCard({ project }) {
  const isLogo = Boolean(project.image && project.image.includes('logo'));

  return (
    <article className="project-card reveal">
      <Link
        to={`/project/${project.slug}`}
        className={`pc-thumb${isLogo ? ' pc-thumb-contain' : ''}`}
        aria-label={`Read ${project.title} project details`}
      >
        {project.image ? (
          <img
            src={project.image}
            srcSet={project.imageSrcSet}
            sizes={project.imageSrcSet ? '(max-width: 768px) 92vw, (max-width: 1080px) 46vw, 380px' : undefined}
            alt={`${project.title} — ${project.category}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectBlueprint category="Scheduling Architecture" />
        )}
        <span className={`badge badge-${project.status} pc-status-float`}>
          {STATUS_LABEL[project.status] || project.status}
        </span>
      </Link>

      <div className="pc-body">
        <p className="pc-cat">{project.category}</p>
        <h3>
          <Link to={`/project/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="pc-desc">{project.short_description}</p>

        <div className="chip-row pc-tech">
          {(project.technologies || []).slice(0, 4).map((tech) => (
            <span className="chip chip-compact" key={tech}>{tech}</span>
          ))}
          {(project.technologies || []).length > 4 && (
            <span className="chip chip-compact">+{project.technologies.length - 4}</span>
          )}
        </div>

        <div className="pc-foot">
          <Link
            to={`/project/${project.slug}`}
            className="btn btn-outline btn-sm"
            aria-label={`View details for ${project.title}`}
          >
            View Details <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>

          <div className="pc-ext-links">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="pc-icon-link"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className="pc-icon-link"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
              >
                <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const visible = PROJECTS.filter((p) => p.visible !== false);

  return (
    <section id="projects" className="section">
      <div className="cx">
        <SectionHeader
          kicker="projects"
          title="Selected"
          accent="Work"
          subtitle="Real systems and web applications I have contributed to or engineered from scratch."
        />

        {visible.length === 0 ? (
          <div className="state-box">
            <i className="bi bi-folder2-open" aria-hidden="true"></i>
            No projects published yet. Check back soon.
          </div>
        ) : (
          <div className="project-grid">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
