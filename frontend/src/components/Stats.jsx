import useCountUp from '../hooks/useCountUp.js';

const STATS = [
  { icon: 'bi-emoji-smile', end: 2, label: 'Happy Clients' },
  { icon: 'bi-journal-richtext', end: 2, label: 'Projects' },
  { icon: 'bi-headset', end: 1453, label: 'Hours Of Support' },
  { icon: 'bi-people', end: 1, label: 'Hard Workers' },
];

function StatItem({ icon, end, label }) {
  const [ref, value] = useCountUp(end);
  return (
    <div className="col-lg-3 col-md-6">
      <div className="stats-item" ref={ref}>
        <i className={`bi ${icon}`}></i>
        <span>{value}</span>
        <p><strong>{label}</strong></p>
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="stats section">
      <div className="container">
        <div className="row gy-4">
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
