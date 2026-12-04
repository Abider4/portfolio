import { SERVICES } from '../../data/profile.js';

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container-x">
        <div className="section-head reveal">
          <p className="kicker">services</p>
          <h2>What I Can Do For You</h2>
          <p>
            Development services I can deliver independently with the stack I
            use every day.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="card service-card reveal" key={s.title}>
              <div className="icon">
                <i className={`bi ${s.icon}`}></i>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
