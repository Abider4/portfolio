const contactService = require('../services/contactService');

async function sendMessage(req, res, next) {
  try {
    await contactService.sendMessage(req.body || {});
    res.status(201).json({ message: 'Message received.' });
  } catch (err) {
    next(err);
  }
}

async function listMessages(req, res, next) {
  try {
    res.json(await contactService.listMessages());
  } catch (err) {
    next(err);
  }
}

async function getMessage(req, res, next) {
  try {
    res.json(await contactService.getMessage(req.params.id));
  } catch (err) {
    next(err);
  }
}

async function markRead(req, res, next) {
  try {
    await contactService.markRead(req.params.id, req.body.is_read);
    res.json({ message: 'Message updated.' });
  } catch (err) {
    next(err);
  }
}

async function removeMessage(req, res, next) {
  try {
    await contactService.removeMessage(req.params.id);
    res.json({ message: 'Message deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendMessage, listMessages, getMessage, markRead, removeMessage };
