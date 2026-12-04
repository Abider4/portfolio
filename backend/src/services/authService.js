/**
 * Business-logic layer for authentication. Owns hashing/verification and
 * token issuing. There is no public registration: admin accounts are
 * created through the database tier (initDb.js with ADMIN_EMAIL env).
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Dummy hash used to keep login timing constant when the email is unknown.
const DUMMY_HASH = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}
class UnauthorizedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

async function login({ email, password }) {
  if (!email || !password) {
    throw new ValidationError('Email and password are required.');
  }
  if (!EMAIL_RE.test(email)) {
    throw new ValidationError('Invalid email address.');
  }

  const user = await userRepository.findByEmail(email);
  const hash = user ? user.password_hash : DUMMY_HASH;
  const match = await bcrypt.compare(String(password), hash);

  if (!user || !match) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'dev-secret-change-me',
    { expiresIn: '8h' }
  );

  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}

module.exports = { login, ValidationError, UnauthorizedError };
