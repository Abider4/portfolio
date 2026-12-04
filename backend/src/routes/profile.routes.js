const express = require('express');
const profileController = require('../controllers/profileController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', profileController.getProfile);
router.put('/', requireAuth, requireAdmin, profileController.updateProfile);

module.exports = router;
