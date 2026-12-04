/**
 * Data-access layer for users. Pure SQL, no business logic.
 * The connection lives in the database tier (see src/config/db.js).
 */
const { query } = require('../config/db');

async function findByEmail(email) {
  const rows = await query(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = :email',
    { email }
  );
  return rows[0] || null;
}

async function findById(id) {
  const rows = await query(
    'SELECT id, name, email, role FROM users WHERE id = :id',
    { id }
  );
  return rows[0] || null;
}

module.exports = { findByEmail, findById };
