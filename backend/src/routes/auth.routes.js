const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');

const router = express.Router();

// Login only — there is no public registration. Admin accounts are
// created through the database tier (initDb.js with ADMIN_EMAIL env).
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts, try again later.' },
});

router.post('/login', authLimiter, authController.login);

module.exports = router;
