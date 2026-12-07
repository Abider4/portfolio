import { useState } from 'react';
import { sendContact } from '../../api/client.js';

export default function Contact({ profile }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot
  });
  const [status, setStatus] = useState(null); // null | 'loading' | 'sent' | 'error'
  const [note, setNote] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return 'Please enter a valid email address.';
    if (!form.subject.trim()) return 'Please enter a subject.';
    if (form.message.trim().length < 10)
      return 'Please write a message (at least 10 characters).';
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Silently reject honeypot-filled submissions (bots).
    if (form.website) return;

    const err = validate();
    if (err) {
      setStatus('error');
      setNote(err);
      return;
    }

    setStatus('loading');
    setNote('');

    try {
      await sendContact(form);
      setStatus('sent');
      setNote('Your message has been sent. Thank you!');
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (apiErr) {
      setStatus('error');
      setNote(
        apiErr.message || 'Sending failed. Please try again or email me directly.'
      );
    }
  };

  const items = [
    { icon: 'bi-envelope', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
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
          {/* Contact info */}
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

          {/* Contact form → Formspree */}
          <form className="reveal" onSubmit={onSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="field full">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="field full">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="7"
                  value={form.message}
                  onChange={onChange}
                  required
                ></textarea>
              </div>

              {/* Honeypot — hidden from humans, visible to bots */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={onChange}
                />
              </div>

              <div className="full">
                <button
                  className="btn btn-primary"
                  type="submit"
                  disabled={status === 'loading' || status === 'sent'}
                >
                  {status === 'loading' ? (
                    <><i className="bi bi-arrow-repeat"></i> Sending…</>
                  ) : status === 'sent' ? (
                    <><i className="bi bi-check2"></i> Sent!</>
                  ) : (
                    <><i className="bi bi-send"></i> Send Message</>
                  )}
                </button>

                {note && (
                  <p
                    className={`form-note ${status === 'error' ? 'err' : 'ok'}`}
                    role="status"
                  >
                    {note}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
