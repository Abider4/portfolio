const express = require('express');
const rateLimit = require('express-rate-limit');
const contactController = require('../controllers/contactController');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent, try again later.' },
});

router.post('/', contactLimiter, contactController.sendMessage);

module.exports = router;
