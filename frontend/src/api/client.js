/**
 * Static-site API layer.
 *
 * All project and profile data is served from local JS data files.
 * The only real network call is the Formspree contact form submission.
 *
 * Configure your Formspree endpoint in .env:
 *   VITE_FORMSPREE_ID=your_formspree_form_id
 *
 * Get a free endpoint at https://formspree.io
 */

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || '';

/**
 * Submit the contact form to Formspree.
 * @param {{ name, email, subject, message }} payload
 */
export async function sendContact(payload) {
  if (!FORMSPREE_ID) {
    throw new Error(
      'Contact form is not configured. Set VITE_FORMSPREE_ID in your environment.'
    );
  }

  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      // website is the honeypot — Formspree ignores unknown fields
      _gotcha: payload.website || '',
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      (data.errors && data.errors.map((e) => e.message).join(', ')) ||
        'Message could not be sent. Please try again or email me directly.'
    );
  }
}

export default { sendContact };
