import { SERVICES } from '../../data/profile.js';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="cx">
        <SectionHeader
          kicker="capabilities"
          title="How I Can"
          accent="Help"
          subtitle="Core engineering areas I deliver reliably with my full-stack toolkit."
        />

        <div className="svc-grid">
          {SERVICES.map((service) => (
            <article className="svc-card reveal" key={service.title}>
              <div className="icon-box icon-box-lg">
                <i className={`bi ${service.icon}`} aria-hidden="true"></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
