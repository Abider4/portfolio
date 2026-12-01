import { useEffect, useState } from 'react';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'app', label: 'App' },
  { key: 'product', label: 'Product' },
  { key: 'branding', label: 'Branding' },
  { key: 'books', label: 'Books' },
];

const ITEMS = [
  { title: 'App 1', category: 'app', image: '/assets/img/portfolio/bg_3.jpg' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState([]);

  // Portfolio items are served by the Express API; fall back to the
  // built-in list when the API is unreachable.
  useEffect(() => {
    fetch('/api/portfolio')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setItems(data))
      .catch(() => setItems(ITEMS));
  }, []);

  const visible = filter === 'all' ? items : items.filter((i) => i.category === filter);

  return (
    <section id="portfolio" className="portfolio section light-background">
      <div className="container section-title">
        <h2>Portfolio</h2>
        <p>
          Welcome to my portfolio! I'm a website developer with two years of
          experience in crafting responsive, user-friendly websites. My
          expertise lies in HTML, CSS, and Bootstrap, where I focus on
          building clean, modern designs that offer seamless user experiences.
        </p>
      </div>

      <div className="container">
        <ul className="portfolio-filters isotope-filters">
          {FILTERS.map((f) => (
            <li
              key={f.key}
              className={filter === f.key ? 'filter-active' : ''}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </li>
          ))}
        </ul>

        <div className="row gy-4 isotope-container">
          {visible.map((item, i) => (
            <div key={i} className="col-lg-4 col-md-6 portfolio-item isotope-item">
              <div className="portfolio-content h-100">
                <img src={item.image} className="img-fluid" alt={item.title} />
                <div className="portfolio-info">
                  <h4>{item.title}</h4>
                  {item.link && (
                    <a href={item.link} title="More Details" className="details-link">
                      <i className="bi bi-link-45deg"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
