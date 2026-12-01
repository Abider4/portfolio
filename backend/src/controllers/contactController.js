const contactService = require('../services/contactService');

async function sendMessage(req, res, next) {
  try {
    await contactService.sendMessage(req.body || {});
    res.status(201).json({ message: 'Message received.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendMessage };
