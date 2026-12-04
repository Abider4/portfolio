const express = require('express');
const rateLimit = require('express-rate-limit');
const contactController = require('../controllers/contactController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent, try again later.' },
});

router.post('/', contactLimiter, contactController.sendMessage);

// Message management is admin-only.
router.get('/', requireAuth, requireAdmin, contactController.listMessages);
router.get('/:id', requireAuth, requireAdmin, contactController.getMessage);
router.patch('/:id/read', requireAuth, requireAdmin, contactController.markRead);
router.delete('/:id', requireAuth, requireAdmin, contactController.removeMessage);

module.exports = router;
