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

async function listAll() {
  return query(
    'SELECT id, name, email, subject, message, is_read, created_at FROM contact_messages ORDER BY created_at DESC'
  );
}

async function findById(id) {
  const rows = await query(
    'SELECT id, name, email, subject, message, is_read, created_at FROM contact_messages WHERE id = :id',
    { id }
  );
  return rows[0] || null;
}

async function markRead(id, isRead) {
  await query('UPDATE contact_messages SET is_read = :isRead WHERE id = :id', {
    id,
    isRead: isRead ? 1 : 0,
  });
}

async function remove(id) {
  await query('DELETE FROM contact_messages WHERE id = :id', { id });
}

module.exports = { create, listAll, findById, markRead, remove };
