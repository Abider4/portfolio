/**
 * Business-logic layer for authentication. Owns hashing/verification.
 */
const bcrypt = require('bcryptjs');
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
class ConflictError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ConflictError';
  }
}
class UnauthorizedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

async function register({ name, email, password }) {
  if (!name || !email || !password) {
    throw new ValidationError('Name, email and password are required.');
  }
  if (!EMAIL_RE.test(email)) {
    throw new ValidationError('Invalid email address.');
  }
  if (typeof password !== 'string' || password.length < 8) {
    throw new ValidationError('Password must be at least 8 characters.');
  }

  const existing = await userRepository.findByEmail(email);
  if (existing) {
    throw new ConflictError('An account with this email already exists.');
  }

  const rounds = parseInt(process.env.BCRYPT_ROUNDS || '10', 10);
  const passwordHash = await bcrypt.hash(password, rounds);

  return userRepository.create({
    name: String(name).slice(0, 100),
    email,
    passwordHash,
  });
}

async function login({ email, password }) {
  if (!email || !password) {
    throw new ValidationError('Email and password are required.');
  }

  const user = await userRepository.findByEmail(email);
  const hash = user ? user.password_hash : DUMMY_HASH;
  const match = await bcrypt.compare(String(password), hash);

  if (!user || !match) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  return { id: user.id, name: user.name, email: user.email };
}

module.exports = { register, login, ValidationError, ConflictError, UnauthorizedError };
