export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container section-title">
        <h2>About</h2>
        <p>
          I am a skilled website developer with expertise in HTML, CSS, and
          Bootstrap. I specialize in crafting responsive and visually
          appealing websites that offer seamless user experiences.
        </p>
      </div>

      <div className="container">
        <div className="row gy-4 justify-content-center">
          <div className="col-lg-4">
            <img src="/assets/img/abider.jpeg" className="img-fluid" alt="Abyder Mifta" />
          </div>
          <div className="col-lg-8 content">
            <h2>React &amp; Web Developer.</h2>
            <p className="fst-italic py-3">
              My proficiency in HTML and CSS allows me to build clean,
              well-structured code and create custom layouts, while my
              experience with Bootstrap ensures that my designs are both
              mobile-friendly and consistent across various devices. My
              passion for web development drives me to stay updated with the
              latest industry trends and best practices, enabling me to
              deliver high-quality, functional, and aesthetically pleasing
              websites.
            </p>
            <div className="row">
              <div className="col-lg-6">
                <ul>
                  <li><i className="bi bi-chevron-right"></i> <strong>Birthday:</strong> <span>19 Mar 2003</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Website:</strong> <span>www.</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Phone:</strong> <span>+251969304204</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>City:</strong> <span>Bishoftu, Ethiopia</span></li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul>
                  <li><i className="bi bi-chevron-right"></i> <strong>Age:</strong> <span>21</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Degree:</strong> <span>in process</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Email:</strong> <span>amabidermifta@gmail.com</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Freelance:</strong> <span>Available</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
