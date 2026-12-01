/**
 * Business-logic layer for portfolio items.
 */
const portfolioRepository = require('../repositories/portfolioRepository');

async function listItems(category) {
  return category
    ? portfolioRepository.findByCategory(String(category))
    : portfolioRepository.findAll();
}

module.exports = { listItems };
