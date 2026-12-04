/**
 * Backend application entry point (application tier of the 3-tier design).
 *
 * Layering: routes (HTTP) -> controllers (request/response) ->
 *           services (business logic) -> repositories (SQL) -> MySQL
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const portfolioRoutes = require('./routes/portfolio.routes');
const contactRoutes = require('./routes/contact.routes');
const profileRoutes = require('./routes/profile.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Uploaded project screenshots (admin-managed).
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads'), { maxAge: '7d' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/projects', portfolioRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

// Dynamic sitemap so project detail pages are always listed.
app.get('/sitemap.xml', async (req, res) => {
  try {
    const portfolioService = require('./services/portfolioService');
    const projects = await portfolioService.listPublic();
    const base = process.env.PUBLIC_BASE_URL || 'https://abidermifta.dev';
    const urls = ['', ...projects.map((p) => `/project/${p.slug}`)]
      .map((u) => `  <url><loc>${base}${u}</loc></url>`)
      .join('\n');
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  } catch {
    res.type('application/xml').send(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>'
    );
  }
});

app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

// Map service-layer and parser errors to HTTP statuses.
const STATUS_BY_NAME = {
  ValidationError: 400,
  ConflictError: 409,
  UnauthorizedError: 401,
  NotFoundError: 404,
};

app.use((err, req, res, next) => {
  if (err.name && STATUS_BY_NAME[err.name]) {
    return res.status(STATUS_BY_NAME[err.name]).json({ message: err.message });
  }
  if (err.statusCode && err.statusCode < 500) {
    return res.status(err.statusCode).json({ message: 'Malformed request body.' });
  }
  if (err.message && err.message.includes('image files')) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
