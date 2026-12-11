import { useForm, ValidationError } from '@formspree/react';
import SectionHeader from '../ui/SectionHeader.jsx';

const FORM_ID = 'xdezovbz';

export default function Contact({ profile }) {
  const [state, handleSubmit] = useForm(FORM_ID);

  const items = [
    { icon: 'bi-envelope', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'bi-geo-alt', label: 'Location', value: profile.location },
    profile.phone && { icon: 'bi-telephone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    profile.github_url && {
      icon: 'bi-github',
      label: 'GitHub',
      value: 'github.com/Abider4',
      href: profile.github_url,
    },
    profile.linkedin_url && {
      icon: 'bi-linkedin',
      label: 'LinkedIn',
      value: 'LinkedIn profile',
      href: profile.linkedin_url,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="section section-alt">
      <div className="cx">
        <SectionHeader
          kicker="contact"
          title="Let's Work"
          accent="Together"
          subtitle="Open to internships, junior software engineering roles, and thoughtful web development collaborations."
        />

        <div className="contact-layout">
          <div className="contact-panel reveal">
            <p className="contact-lead">
              Whether you&apos;re hiring for a software engineering team, looking for a web developer,
              or interested in collaborating on a project, feel free to reach out directly.
            </p>

            <div className="contact-info-list">
              {items.map((item) => (
                <div className="ci-item" key={item.label}>
                  <div className="icon-box">
                    <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                  </div>
                  <div className="ci-body">
                    <span className="ci-label">{item.label}</span>
                    {item.href ? (
                      <a
                        className="ci-val"
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="ci-val">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form-card reveal">
            {state.succeeded ? (
              <div className="contact-success">
                <span className="icon-box icon-box-lg" aria-hidden="true">
                  <i className="bi bi-check2-circle"></i>
                </span>
                <h3>Message sent</h3>
                <p>Thanks for reaching out. I&apos;ll reply to your email as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">Your Name</label>
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      placeholder="Jane Doe"
                      autoComplete="name"
                      required
                    />
                    <ValidationError field="name" prefix="Name" errors={state.errors} className="form-note err" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Your Email</label>
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      placeholder="jane@example.com"
                      autoComplete="email"
                      required
                    />
                    <ValidationError field="email" prefix="Email" errors={state.errors} className="form-note err" />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-subject">Subject</label>
                    <input
                      id="c-subject"
                      type="text"
                      name="subject"
                      placeholder="Internship / Project inquiry"
                      required
                    />
                    <ValidationError field="subject" prefix="Subject" errors={state.errors} className="form-note err" />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-message">Message</label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows="6"
                      placeholder="Tell me a bit about what you're building or looking for..."
                      required
                    ></textarea>
                    <ValidationError field="message" prefix="Message" errors={state.errors} className="form-note err" />
                  </div>

                  <div className="hp" aria-hidden="true">
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="full">
                    <button className="btn btn-gold" type="submit" disabled={state.submitting}>
                      {state.submitting ? (
                        <>
                          <i className="bi bi-arrow-repeat" aria-hidden="true"></i> Sending…
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send" aria-hidden="true"></i> Send Message
                        </>
                      )}
                    </button>
                    {state.errors && state.errors.length > 0 && !state.errors.some((e) => e.field) && (
                      <p className="form-note err" role="alert">
                        Something went wrong. Email me directly at{' '}
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
