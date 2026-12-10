import { useForm, ValidationError } from '@formspree/react';

const FORM_ID = 'xdezovbz';

export default function Contact({ profile }) {
  const [state, handleSubmit] = useForm(FORM_ID);

  const items = [
    { icon: 'bi-envelope',  label: 'Email',    value: profile.email,    href: `mailto:${profile.email}` },
    { icon: 'bi-geo-alt',   label: 'Location', value: profile.location },
    profile.phone && { icon: 'bi-telephone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    profile.github_url && { icon: 'bi-github', label: 'GitHub', value: 'github.com/Abider4', href: profile.github_url },
    profile.linkedin_url && { icon: 'bi-linkedin', label: 'LinkedIn', value: 'LinkedIn profile', href: profile.linkedin_url },
  ].filter(Boolean);

  return (
    <section id="contact" className="section">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">contact</p>
          <h2>Get In <span>Touch</span></h2>
          <p>
            I'm open to internship opportunities, junior developer roles, and freelance work.
            Messages go straight to my inbox.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact info */}
          <div className="contact-info-list reveal">
            {items.map(item => (
              <div className="ci-item" key={item.label}>
                <div className="ci-icon">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <div>
                  <span className="ci-label">{item.label}</span>
                  {item.href ? (
                    <a
                      className="ci-val"
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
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

          {/* Form / success state */}
          {state.succeeded ? (
            <div className="contact-success reveal">
              <i className="bi bi-check-circle"></i>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. I'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form className="reveal" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="c-name">Your Name</label>
                  <input id="c-name" type="text" name="name" autoComplete="name" required />
                  <ValidationError field="name" prefix="Name" errors={state.errors} className="form-note err" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Your Email</label>
                  <input id="c-email" type="email" name="email" autoComplete="email" required />
                  <ValidationError field="email" prefix="Email" errors={state.errors} className="form-note err" />
                </div>
                <div className="field full">
                  <label htmlFor="c-subject">Subject</label>
                  <input id="c-subject" type="text" name="subject" required />
                  <ValidationError field="subject" prefix="Subject" errors={state.errors} className="form-note err" />
                </div>
                <div className="field full">
                  <label htmlFor="c-message">Message</label>
                  <textarea id="c-message" name="message" rows="7" required></textarea>
                  <ValidationError field="message" prefix="Message" errors={state.errors} className="form-note err" />
                </div>

                {/* Honeypot */}
                <div className="hp" aria-hidden="true">
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="full">
                  <button className="btn btn-gold" type="submit" disabled={state.submitting}>
                    {state.submitting
                      ? <><i className="bi bi-arrow-repeat"></i> Sending…</>
                      : <><i className="bi bi-send"></i> Send Message</>
                    }
                  </button>
                  {state.errors && state.errors.length > 0 && !state.errors.some(e => e.field) && (
                    <p className="form-note err" role="alert">
                      Something went wrong. Email me at{' '}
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
