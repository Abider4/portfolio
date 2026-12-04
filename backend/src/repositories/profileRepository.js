/**
 * Data-access layer for the site profile (single row, id = 1).
 */
const { query } = require('../config/db');

async function get() {
  const rows = await query('SELECT * FROM site_profile WHERE id = 1');
  return rows[0] || null;
}

async function update(p) {
  await query(
    `UPDATE site_profile SET
      name = :name, title = :title, intro = :intro, about = :about,
      email = :email, phone = :phone, location = :location,
      github_url = :github_url, linkedin_url = :linkedin_url, cv_file = :cv_file
     WHERE id = 1`,
    p
  );
}

module.exports = { get, update };
