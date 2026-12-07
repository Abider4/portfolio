/**
 * CV download band.
 * Place your PDF at frontend/public/cv.pdf.
 * Set VITE_CV_AVAILABLE=true in your .env to show the download button.
 * When the env var is absent (Vercel, local dev without .env), the band
 * shows a friendly message instead of a broken link.
 */

const CV_FILE = 'cv.pdf';
const CV_AVAILABLE = import.meta.env.VITE_CV_AVAILABLE === 'true';

export default function CvBand() {
  return (
    <section id="cv" className="section">
      <div className="container-x">
        <div className="cv-band reveal">
          <div>
            <h3>Looking for my full résumé?</h3>
            <p>
              {CV_AVAILABLE
                ? 'Download a complete summary of my education, experience, and skills.'
                : 'CV coming soon — in the meantime, feel free to reach out via the contact form.'}
            </p>
          </div>

          {CV_AVAILABLE ? (
            <a className="btn btn-primary" href={`/${CV_FILE}`} download>
              <i className="bi bi-file-earmark-pdf"></i> Download CV
            </a>
          ) : (
            <a className="btn btn-ghost" href="#contact">
              <i className="bi bi-envelope"></i> Contact Me
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
