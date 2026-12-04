const express = require('express');
const portfolioController = require('../controllers/portfolioController');

const router = express.Router();

router.get('/', portfolioController.listPublic);
router.get('/:slug', portfolioController.getBySlug);

module.exports = router;
