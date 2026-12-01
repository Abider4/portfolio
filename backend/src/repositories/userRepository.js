/**
 * Data-access layer for users. Pure SQL, no business logic.
 * The connection lives in the database tier (see src/config/db.js).
 */
const { query } = require('../config/db');

async function findByEmail(email) {
  const rows = await query(
    'SELECT id, name, email, password_hash FROM users WHERE email = :email',
    { email }
  );
  return rows[0] || null;
}

async function create({ name, email, passwordHash }) {
  const result = await query(
    'INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :hash)',
    { name, email, hash: passwordHash }
  );
  return { id: result.insertId, name, email };
}

module.exports = { findByEmail, create };
