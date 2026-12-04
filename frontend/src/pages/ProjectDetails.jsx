import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client.js';
import useSeo from '../hooks/useSeo.js';

const STATUS_LABEL = { completed: 'Completed', in_progress: 'In Progress', proposed: 'Proposed' };

export default function ProjectDetails() {
  const { slug } = useParams();
  const [state, setState] = useState({ loading: true, project: null, error: null });

  const project = state.project;
  useSeo(
    project ? project.title : 'Project',
    project ? project.short_description : 'Project details'
  );

  useEffect(() => {
    setState({ loading: true, project: null, error: null });
    api
      .getProject(slug)
      .then((p) => setState({ loading: false, project: p, error: null }))
      .catch((err) => setState({ loading: false, project: null, error: err }));
  }, [slug]);

  if (state.loading) {
    return (
      <div className="section container-x">
        <div className="state-box"><i className="bi bi-arrow-repeat"></i>Loading project…</div>
      </div>
    );
  }

  if (state.error || !project) {
    return (
      <div className="section container-x">
        <div className="state-box error">
          <i className="bi bi-exclamation-triangle"></i>
          {state.error && state.error.status === 404
            ? 'This project could not be found.'
            : 'This project is temporarily unavailable.'}
        </div>
        <p className="mt-3" style={{ textAlign: 'center' }}>
          <Link to="/" className="btn btn-ghost">← Back to portfolio</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="project-detail section">
      <div className="container-x">
        <p className="mt-2">
          <Link to="/" className="text-muted-x" style={{ fontSize: '0.9rem' }}>← All projects</Link>
        </p>

        <div className="section-head mt-2">
          <p className="kicker">{project.category}</p>
          <h2>{project.title}</h2>
          <p style={{ color: 'var(--muted)', maxWidth: 700 }}>{project.short_description}</p>
          <div className="chip-row mt-2" style={{ gap: '0.5rem' }}>
            <span className={`badge badge-${project.status}`}>{STATUS_LABEL[project.status]}</span>
            {(project.technologies || []).map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
        </div>

        {project.image && (
          <img className="hero-img" src={project.image} alt={project.title} />
        )}

        <div className="detail-grid">
          <div>
            {project.problem && (
              <>
                <h3>Problem</h3>
                <p className="text-muted-x">{project.problem}</p>
              </>
            )}

            {(project.objectives || []).length > 0 && (
              <>
                <h3 className="mt-4">Objectives</h3>
                <ul className="text-muted-x">
                  {project.objectives.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </>
            )}

            {(project.features || []).length > 0 && (
              <>
                <h3 className="mt-4">Main Features</h3>
                <ul className="text-muted-x">
                  {project.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </>
            )}

            {project.my_contribution && (
              <>
                <h3 className="mt-4">My Contribution</h3>
                <p className="text-muted-x">{project.my_contribution}</p>
              </>
            )}

            {(project.screenshots || []).length > 0 && (
              <>
                <h3 className="mt-4">Screenshots</h3>
                <div className="shot-row">
                  {project.screenshots.map((src, i) => (
                    <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="detail-side">
            <div className="card">
              <dl>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{STATUS_LABEL[project.status] || project.status}</dd>
                </div>
                <div>
                  <dt>Technologies</dt>
                  <dd>{(project.technologies || []).join(', ')}</dd>
                </div>
              </dl>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {project.github_url && (
                  <a className="btn btn-ghost" href={project.github_url} target="_blank" rel="noreferrer">
                    <i className="bi bi-github"></i> GitHub Repository
                  </a>
                )}
                {project.demo_url && (
                  <a className="btn btn-primary" href={project.demo_url} target="_blank" rel="noreferrer">
                    <i className="bi bi-box-arrow-up-right"></i> Live Demo
                  </a>
                )}
                {!project.github_url && !project.demo_url && (
                  <p className="text-muted-x" style={{ fontSize: '0.85rem', margin: 0 }}>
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
