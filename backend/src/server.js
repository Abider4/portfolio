/**
 * Backend application entry point (application tier of the 3-tier design).
 *
 * Layering: routes (HTTP) -> controllers (request/response) ->
 *           services (business logic) -> repositories (SQL) -> MySQL
 */
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const portfolioRoutes = require('./routes/portfolio.routes');
const contactRoutes = require('./routes/contact.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

// Map service-layer errors to HTTP statuses.
const STATUS_BY_NAME = {
  ValidationError: 400,
  ConflictError: 409,
  UnauthorizedError: 401,
};

app.use((err, req, res, next) => {
  if (err.name && STATUS_BY_NAME[err.name]) {
    return res.status(STATUS_BY_NAME[err.name]).json({ message: err.message });
  }
  if (err.statusCode && err.statusCode < 500) {
    return res.status(err.statusCode).json({ message: 'Malformed request body.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
