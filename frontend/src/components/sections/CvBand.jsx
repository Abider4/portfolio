const CV_FILE      = 'cv.pdf';
const CV_AVAILABLE = import.meta.env.VITE_CV_AVAILABLE === 'true';

export default function CvBand() {
  return (
    <section id="cv" className="section">
      <div className="cx">
        <div className="cv-band reveal">
          <div>
            <h3>Looking for my full résumé?</h3>
            <p>
              {CV_AVAILABLE
                ? 'Download a complete summary of my education, experience, and skills.'
                : 'CV coming soon — reach out via the contact form in the meantime.'}
            </p>
          </div>
          {CV_AVAILABLE ? (
            <a className="btn btn-gold" href={`/${CV_FILE}`} download>
              <i className="bi bi-file-earmark-pdf"></i> Download CV
            </a>
          ) : (
            <a
              className="btn btn-outline"
              href="#contact"
              onClick={e => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <i className="bi bi-envelope"></i> Contact Me
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
