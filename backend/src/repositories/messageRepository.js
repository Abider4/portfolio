/**
 * Data-access layer for contact messages. Pure SQL, no business logic.
 */
const { query } = require('../config/db');

async function create({ name, email, subject, message }) {
  await query(
    `INSERT INTO contact_messages (name, email, subject, message)
     VALUES (:name, :email, :subject, :message)`,
    { name, email, subject, message }
  );
}

module.exports = { create };
