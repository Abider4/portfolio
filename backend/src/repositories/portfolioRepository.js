/**
 * Data-access layer for projects. Pure SQL, no business logic.
 */
const { query } = require('../config/db');

const PUBLIC_COLUMNS = `id, slug, title, category, status, short_description, problem,
  objectives, features, technologies, my_contribution, github_url, demo_url,
  image, screenshots, visible, created_at, updated_at`;

async function findVisible() {
  return query(
    `SELECT ${PUBLIC_COLUMNS} FROM projects WHERE visible = 1 ORDER BY sort_order, id`
  );
}

async function findVisibleBySlug(slug) {
  const rows = await query(
    `SELECT ${PUBLIC_COLUMNS} FROM projects WHERE slug = :slug AND visible = 1`,
    { slug }
  );
  return rows[0] || null;
}

async function findAll() {
  return query(
    `SELECT ${PUBLIC_COLUMNS} FROM projects ORDER BY sort_order, id`
  );
}

async function findBySlug(slug) {
  const rows = await query(
    `SELECT ${PUBLIC_COLUMNS} FROM projects WHERE slug = :slug`,
    { slug }
  );
  return rows[0] || null;
}

async function findById(id) {
  const rows = await query(
    `SELECT ${PUBLIC_COLUMNS} FROM projects WHERE id = :id`,
    { id }
  );
  return rows[0] || null;
}

async function existsSlug(slug, excludeId = 0) {
  const rows = await query(
    'SELECT id FROM projects WHERE slug = :slug AND id != :id LIMIT 1',
    { slug, id: excludeId }
  );
  return rows.length > 0;
}

async function create(p) {
  const result = await query(
    `INSERT INTO projects
      (slug, title, category, status, short_description, problem, objectives,
       features, technologies, my_contribution, github_url, demo_url, image,
       screenshots, sort_order, visible)
     VALUES (:slug, :title, :category, :status, :short_description, :problem,
       :objectives, :features, :technologies, :my_contribution, :github_url,
       :demo_url, :image, :screenshots, :sort_order, :visible)`,
    p
  );
  return result.insertId;
}

async function update(id, p) {
  await query(
    `UPDATE projects SET
      slug = :slug, title = :title, category = :category, status = :status,
      short_description = :short_description, problem = :problem,
      objectives = :objectives, features = :features, technologies = :technologies,
      my_contribution = :my_contribution, github_url = :github_url,
      demo_url = :demo_url, image = :image, screenshots = :screenshots,
      sort_order = :sort_order, visible = :visible
     WHERE id = :id`,
    { ...p, id }
  );
}

async function remove(id) {
  await query('DELETE FROM projects WHERE id = :id', { id });
}

module.exports = {
  findVisible,
  findVisibleBySlug,
  findAll,
  findBySlug,
  findById,
  existsSlug,
  create,
  update,
  remove,
};
