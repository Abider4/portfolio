import { useEffect, useState } from 'react';

/**
 * The CV is a real file, not a generated document. Place your PDF at
 * frontend/public/cv.pdf (or set cv_file in the admin profile) and the
 * download button activates automatically.
 */
export default function CvBand({ profile }) {
  const cvFile = profile.cv_file || 'cv.pdf';
  const [cvExists, setCvExists] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/${cvFile}`, { method: 'HEAD' })
      .then((r) => !cancelled && setCvExists(r.ok))
      .catch(() => !cancelled && setCvExists(false));
    return () => {
      cancelled = true;
    };
  }, [cvFile]);

  return (
    <section id="cv" className="section">
      <div className="container-x">
        <div className="cv-band reveal">
          <div>
            <h3>Looking for my full résumé?</h3>
            <p>
              {cvExists === false
                ? 'The CV file is not configured yet — place your PDF at frontend/public/cv.pdf.'
                : 'Download a complete summary of my education, experience, and skills.'}
            </p>
          </div>
          <a
            className="btn btn-primary"
            href={cvExists === false ? '#cv' : `/${cvFile}`}
            download={cvExists ? true : undefined}
            style={cvExists === false ? { opacity: 0.5, pointerEvents: 'none' } : {}}
          >
            <i className="bi bi-file-earmark-pdf"></i> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
