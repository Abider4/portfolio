const portfolioService = require('../services/portfolioService');

async function listPublic(req, res, next) {
  try {
    res.json(await portfolioService.listPublic());
  } catch (err) {
    next(err);
  }
}

async function getBySlug(req, res, next) {
  try {
    res.json(await portfolioService.getBySlugPublic(req.params.slug));
  } catch (err) {
    next(err);
  }
}

async function listAll(req, res, next) {
  try {
    res.json(await portfolioService.listAll());
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    res.json(await portfolioService.getById(req.params.id));
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    await portfolioService.create(req.body || {});
    res.status(201).json({ message: 'Project created.' });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    await portfolioService.update(req.params.id, req.body || {});
    res.json({ message: 'Project updated.' });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await portfolioService.remove(req.params.id);
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listPublic, getBySlug, listAll, getById, create, update, remove };
