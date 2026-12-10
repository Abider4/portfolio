import { SERVICES } from '../../data/profile.js';

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="cx">
        <div className="sh reveal">
          <p className="kicker">services</p>
          <h2>What I Can <span>Do</span></h2>
          <p>Development services I can deliver independently with the stack I use every day.</p>
        </div>

        <div className="svc-grid">
          {SERVICES.map(s => (
            <div className="svc-card reveal" key={s.title}>
              <div className="svc-icon">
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
