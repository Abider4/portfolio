const portfolioService = require('../services/portfolioService');

async function listItems(req, res, next) {
  try {
    const items = await portfolioService.listItems(req.query.category);
    res.json(items);
  } catch (err) {
    next(err);
  }
}

module.exports = { listItems };
