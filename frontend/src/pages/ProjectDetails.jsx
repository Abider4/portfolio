import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects.js';
import useSeo from '../hooks/useSeo.js';

const STATUS_LABEL = {
  completed:   'Completed',
  in_progress: 'In Progress',
  proposed:    'Proposed',
};

export default function ProjectDetails() {
  const { slug } = useParams();
  const project   = getProjectBySlug(slug);

  useSeo(
    project ? project.title : 'Project not found',
    project ? project.short_description : 'Project details'
  );

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!project) {
    return (
      <div className="cx" style={{ padding: '5rem 1.25rem', textAlign: 'center' }}>
        <div className="state-box error">
          <i className="bi bi-exclamation-triangle"></i>
          This project could not be found.
        </div>
        <p className="mt-3">
          <Link to="/" className="btn btn-outline">← Back to portfolio</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <div className="cx">
        {/* Back link */}
        <p className="mt-2">
          <Link to="/" className="link-back">
            <i className="bi bi-arrow-left"></i> All projects
          </Link>
        </p>

        {/* Header */}
        <div className="sh" style={{ marginTop: '1.5rem' }}>
          <p className="kicker">{project.category}</p>
          <h2>{project.title}</h2>
          <p>{project.short_description}</p>
          <div className="chip-row mt-2" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className={`badge badge-${project.status}`}>
              {STATUS_LABEL[project.status]}
            </span>
            {(project.technologies || []).map(t => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* Hero image */}
        {project.image && (
          <img className="pd-hero-img" src={project.image} alt={project.title} loading="lazy" />
        )}

        {/* Two-column detail layout */}
        <div className="pd-layout">
          {/* Main content */}
          <div className="pd-main">
            {project.problem && (
              <>
                <h3>Problem</h3>
                <p>{project.problem}</p>
              </>
            )}
            {(project.objectives || []).length > 0 && (
              <>
                <h3>Objectives</h3>
                <ul>
                  {project.objectives.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </>
            )}
            {(project.features || []).length > 0 && (
              <>
                <h3>Main Features</h3>
                <ul>
                  {project.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </>
            )}
            {project.my_contribution && (
              <>
                <h3>My Contribution</h3>
                <p>{project.my_contribution}</p>
              </>
            )}
            {(project.screenshots || []).length > 0 && (
              <>
                <h3>Screenshots</h3>
                <div className="shots-grid">
                  {project.screenshots.map((src, i) => (
                    <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="pd-side">
            <div className="info-card">
              <dl>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className={`badge badge-${project.status}`}>
                      {STATUS_LABEL[project.status]}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Technologies</dt>
                  <dd>{(project.technologies || []).join(', ')}</dd>
                </div>
              </dl>

              <div className="link-stack">
                {project.github_url && (
                  <a className="btn btn-outline btn-sm" href={project.github_url} target="_blank" rel="noreferrer">
                    <i className="bi bi-github"></i> GitHub Repository
                  </a>
                )}
                {project.demo_url && (
                  <a className="btn btn-gold btn-sm" href={project.demo_url} target="_blank" rel="noreferrer">
                    <i className="bi bi-box-arrow-up-right"></i> Live Demo
                  </a>
                )}
                {!project.github_url && !project.demo_url && (
                  <p style={{ color: 'var(--text-3)', fontSize: '0.82rem' }}>
                    Repository and demo links will be added when available.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
