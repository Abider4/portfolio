const profileService = require('../services/profileService');

async function getProfile(req, res, next) {
  try {
    res.json(await profileService.getProfile());
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    await profileService.updateProfile(req.body || {});
    res.json({ message: 'Profile updated.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile, updateProfile };
