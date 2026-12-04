/**
 * Business-logic layer for projects.
 */
const portfolioRepository = require('../repositories/portfolioRepository');

const STATUSES = ['completed', 'in_progress', 'proposed'];
const SLUG_RE = /^[a-z0-9-]+$/;

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

async function listPublic() {
  return portfolioRepository.findVisible();
}

async function getBySlugPublic(slug) {
  const project = await portfolioRepository.findVisibleBySlug(String(slug));
  if (!project) throw new NotFoundError('Project not found.');
  return parseProject(project);
}

function validatePayload(body) {
  const {
    slug, title, category, status, short_description: short,
    technologies, features, objectives,
  } = body;

  if (!title || !String(title).trim()) {
    throw new ValidationError('Title is required.');
  }
  if (!slug || !SLUG_RE.test(String(slug))) {
    throw new ValidationError('Slug must contain only lowercase letters, numbers and dashes.');
  }
  if (!category || !String(category).trim()) {
    throw new ValidationError('Category is required.');
  }
  if (status && !STATUSES.includes(status)) {
    throw new ValidationError(`Status must be one of: ${STATUSES.join(', ')}.`);
  }
  if (!short || !String(short).trim()) {
    throw new ValidationError('A short description is required.');
  }
  for (const field of ['technologies']) {
    const v = body[field];
    if (v !== undefined && v !== null && !Array.isArray(v) && typeof v !== 'string') {
      throw new ValidationError(`${field} must be a list or comma-separated string.`);
    }
  }
  return {
    slug: String(slug),
    title: String(title).slice(0, 150),
    category: String(category).slice(0, 100),
    status: STATUSES.includes(status) ? status : 'in_progress',
    short_description: String(short).slice(0, 300),
    problem: str(body.problem),
    objectives: list(body.objectives),
    features: list(body.features),
    technologies: list(body.technologies),
    my_contribution: str(body.my_contribution),
    github_url: url(body.github_url),
    demo_url: url(body.demo_url),
    image: str(body.image),
    screenshots: list(body.screenshots),
    sort_order: num(body.sort_order, 0),
    visible: body.visible === false || body.visible === 0 ? 0 : 1,
  };
}

function str(v) {
  return v === undefined || v === null ? '' : String(v);
}

function list(v) {
  if (v === undefined || v === null) return [];
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  return String(v)
    .split(/[\n,]/)
    .map((x) => x.trim())
    .filter(Boolean);
}

function num(v, fallback) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
}

function url(v) {
  if (!v) return null;
  const s = String(v).trim();
  return /^https?:\/\//i.test(s) ? s : null;
}

function parseProject(p) {
  return {
    ...p,
    objectives: parseJsonArray(p.objectives),
    features: parseJsonArray(p.features),
    technologies: parseJsonArray(p.technologies),
    screenshots: parseJsonArray(p.screenshots),
  };
}

function parseJsonArray(v) {
  if (v === null || v === undefined) return [];
  try {
    const parsed = JSON.parse(v);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function listAll() {
  const rows = await portfolioRepository.findAll();
  return rows.map(parseProject);
}

async function getById(id) {
  const project = await portfolioRepository.findById(parseInt(id, 10));
  if (!project) throw new NotFoundError('Project not found.');
  return parseProject(project);
}

async function create(body) {
  const payload = validatePayload(body);
  if (await portfolioRepository.existsSlug(payload.slug)) {
    throw new ValidationError('A project with this slug already exists.');
  }
  await portfolioRepository.create(payload);
}

async function update(id, body) {
  const idNum = parseInt(id, 10);
  if (!(await portfolioRepository.findById(idNum))) {
    throw new NotFoundError('Project not found.');
  }
  const payload = validatePayload(body);
  if (await portfolioRepository.existsSlug(payload.slug, idNum)) {
    throw new ValidationError('A project with this slug already exists.');
  }
  await portfolioRepository.update(idNum, payload);
}

async function remove(id) {
  await portfolioRepository.remove(parseInt(id, 10));
}

module.exports = {
  listPublic,
  getBySlugPublic,
  getById,
  listAll,
  create,
  update,
  remove,
  ValidationError,
  NotFoundError,
};
