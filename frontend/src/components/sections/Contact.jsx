import { useForm, ValidationError } from '@formspree/react';

const FORM_ID = 'xdezovbz';

export default function Contact({ profile }) {
  const [state, handleSubmit] = useForm(FORM_ID);

  const items = [
    {
      icon: 'bi-envelope',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    { icon: 'bi-geo-alt', label: 'Location', value: profile.location },
    profile.phone && {
      icon: 'bi-telephone',
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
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
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">contact</p>
          <h2>Get In Touch</h2>
          <p>
            I'm open to internship opportunities, junior developer roles, and
            freelance work. Messages go straight to my inbox.
          </p>
        </div>

        <div className="contact-grid">
          {/* ── Contact info ── */}
          <div className="contact-info reveal">
            {items.map((item) => (
              <div className="item" key={item.label}>
                <i className={`bi ${item.icon}`}></i>
                <div>
                  <strong>{item.label}</strong>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ── Contact form → Formspree ── */}
          {state.succeeded ? (
            <div className="card reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '3rem 2rem', textAlign: 'center' }}>
              <i className="bi bi-check-circle" style={{ fontSize: '2.5rem', color: 'var(--accent)' }}></i>
              <h3 style={{ margin: 0 }}>Message sent!</h3>
              <p style={{ color: 'var(--muted)', margin: 0 }}>
                Thanks for reaching out. I'll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <form className="reveal" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">

                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                  />
                  <ValidationError field="name" prefix="Name" errors={state.errors} className="form-note err" />
                </div>

                <div className="field">
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                  <ValidationError field="email" prefix="Email" errors={state.errors} className="form-note err" />
                </div>

                <div className="field full">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" type="text" name="subject" required />
                  <ValidationError field="subject" prefix="Subject" errors={state.errors} className="form-note err" />
                </div>

                <div className="field full">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="7" required></textarea>
                  <ValidationError field="message" prefix="Message" errors={state.errors} className="form-note err" />
                </div>

                {/* Honeypot — hidden from humans, traps bots */}
                <div className="hp" aria-hidden="true">
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="full">
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={state.submitting}
                  >
                    {state.submitting ? (
                      <><i className="bi bi-arrow-repeat"></i> Sending…</>
                    ) : (
                      <><i className="bi bi-send"></i> Send Message</>
                    )}
                  </button>

                  {/* Global form-level errors (e.g. network failure) */}
                  {state.errors && state.errors.length > 0 &&
                    !state.errors.some(e => e.field) && (
                      <p className="form-note err" role="alert">
                        Something went wrong. Please try again or email me directly at{' '}
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                      </p>
                    )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
