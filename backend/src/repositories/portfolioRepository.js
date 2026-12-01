/**
 * Data-access layer for portfolio items. Pure SQL, no business logic.
 */
const { query } = require('../config/db');

async function findAll() {
  return query('SELECT id, title, category, image, link FROM portfolio_items ORDER BY id');
}

async function findByCategory(category) {
  return query(
    'SELECT id, title, category, image, link FROM portfolio_items WHERE category = :category ORDER BY id',
    { category }
  );
}

module.exports = { findAll, findByCategory };
