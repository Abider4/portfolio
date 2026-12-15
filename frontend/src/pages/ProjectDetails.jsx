import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS, getProjectBySlug } from '../data/projects.js';
import useSeo from '../hooks/useSeo.js';

const STATUS_LABEL = {
  completed:   'Completed',
  in_progress: 'In Progress',
  proposed:    'Proposed',
};

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useSeo(project || null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="cx pd-not-found">
        <div className="state-box error">
          <i className="bi bi-exclamation-triangle" aria-hidden="true"></i>
          <h1>Project not found</h1>
          <p className="mt-2">This project could not be found.</p>
        </div>
        <p className="mt-3">
          <Link to="/" className="btn btn-outline">
            <i className="bi bi-arrow-left" aria-hidden="true"></i> Back to Abider Mifta portfolio
          </Link>
        </p>
      </div>
    );
  }

  const isLogo = Boolean(project.image && project.image.includes('logo'));
  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug && p.visible !== false);

  return (
    <article className="project-detail">
      <div className="cx">
        <nav className="pd-back" aria-label="Breadcrumb">
          <Link to="/" className="link-back">
            <i className="bi bi-house" aria-hidden="true"></i> Home
          </Link>
          <span className="pd-sep" aria-hidden="true">/</span>
          <Link to="/#projects" className="link-back">
            Projects
          </Link>
          <span className="pd-sep" aria-hidden="true">/</span>
          <span className="pd-current">{project.title}</span>
        </nav>

        <header className="sh pd-header">
          <p className="kicker">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.short_description}</p>
          <div className="chip-row mt-2">
            <span className={`badge badge-${project.status}`}>
              {STATUS_LABEL[project.status] || project.status}
            </span>
            {(project.technologies || []).map((tech) => (
              <span className="chip chip-compact" key={tech}>{tech}</span>
            ))}
          </div>
        </header>

        {project.image && (
          <div className={`pd-hero-frame${isLogo ? ' pd-hero-contain' : ''}`}>
            {project.demo_url ? (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit live site: ${project.title}`}
                style={{ display: 'block' }}
              >
                <img
                  src={project.image}
                  srcSet={project.imageSrcSet}
                  sizes={project.imageSrcSet ? '(max-width: 768px) 92vw, 720px' : undefined}
                  alt={`${project.title} — ${project.category}`}
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                  style={{ cursor: 'pointer' }}
                />
                <span className="pd-img-overlay">
                  <i className="bi bi-box-arrow-up-right"></i> Visit Live Site
                </span>
              </a>
            ) : (
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes={project.imageSrcSet ? '(max-width: 768px) 92vw, 720px' : undefined}
                alt={`${project.title} — ${project.category}`}
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
            )}
          </div>
        )}

        <div className="pd-layout">
          <div className="pd-main">
            {project.problem && (
              <section className="pd-block">
                <h2>Problem</h2>
                <p>{project.problem}</p>
              </section>
            )}
            {(project.objectives || []).length > 0 && (
              <section className="pd-block">
                <h2>Objectives</h2>
                <ul>
                  {project.objectives.map((objective, idx) => (
                    <li key={idx}>{objective}</li>
                  ))}
                </ul>
              </section>
            )}
            {(project.features || []).length > 0 && (
              <section className="pd-block">
                <h2>Main Features</h2>
                <ul>
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.my_contribution && (
              <section className="pd-block">
                <h2>My Contribution</h2>
                <p>{project.my_contribution}</p>
              </section>
            )}
            {(project.screenshots || []).length > 0 && (
              <section className="pd-block">
                <h2>Visuals</h2>
                <div className="shots-grid">
                  {project.screenshots.map((src, idx) => (
                    <img key={idx} src={src} alt={`${project.title} visual ${idx + 1}`} loading="lazy" />
                  ))}
                </div>
              </section>
            )}

            {relatedProjects.length > 0 && (
              <section className="pd-block pd-related" aria-label="Related projects">
                <h2>More Projects by Abider Mifta</h2>
                <div className="pd-related-grid">
                  {relatedProjects.map((rel) => (
                    <Link to={`/project/${rel.slug}`} className="pd-related-card" key={rel.slug}>
                      <span className="pc-cat">{rel.category}</span>
                      <strong>{rel.title}</strong>
                      <span className="pd-related-cta">
                        View {rel.title} <i className="bi bi-arrow-right" aria-hidden="true"></i>
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="mt-3">
                  <Link to="/#projects" className="link-back">
                    <i className="bi bi-arrow-left" aria-hidden="true"></i> Return to all projects on Abider Mifta&apos;s homepage
                  </Link>
                </p>
              </section>
            )}
          </div>

          <aside className="pd-side">
            <div className="info-card">
              <dl>
                <div>
                  <dt>Author</dt>
                  <dd>
                    <Link to="/">Abider Mifta</Link>
                  </dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className={`badge badge-${project.status}`}>
                      {STATUS_LABEL[project.status] || project.status}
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
                  <a
                    className="btn btn-outline btn-sm"
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-github" aria-hidden="true"></i> GitHub Repository
                  </a>
                )}
                {project.demo_url && (
                  <a
                    className="btn btn-gold btn-sm"
                    href={project.demo_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i> Live Demo
                  </a>
                )}
                <Link to="/#contact" className="btn btn-outline btn-sm">
                  <i className="bi bi-envelope" aria-hidden="true"></i> Contact Abider Mifta
                </Link>
                {!project.github_url && !project.demo_url && (
                  <p className="pd-empty-note">
                    Repository and demo links will be added when publicly available.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
