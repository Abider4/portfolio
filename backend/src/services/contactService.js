/**
 * Business-logic layer for contact messages (validation + persistence).
 */
const messageRepository = require('../repositories/messageRepository');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

const MAX_LENGTHS = { name: 100, email: 255, subject: 200, message: 5000 };

async function sendMessage({ name, email, subject, message, website }) {
  // Honeypot: real users never fill the hidden "website" field.
  if (website) {
    throw new ValidationError('Request rejected.');
  }
  if (!name || !email || !subject || !message) {
    throw new ValidationError('All fields are required.');
  }
  if (!EMAIL_RE.test(email)) {
    throw new ValidationError('Invalid email address.');
  }
  if (
    String(name).length > MAX_LENGTHS.name ||
    String(email).length > MAX_LENGTHS.email ||
    String(subject).length > MAX_LENGTHS.subject ||
    String(message).length > MAX_LENGTHS.message
  ) {
    throw new ValidationError('One or more fields are too long.');
  }

  await messageRepository.create({
    name: String(name).slice(0, MAX_LENGTHS.name),
    email: String(email).slice(0, MAX_LENGTHS.email),
    subject: String(subject).slice(0, MAX_LENGTHS.subject),
    message: String(message).slice(0, MAX_LENGTHS.message),
  });
}

async function listMessages() {
  return messageRepository.listAll();
}

async function getMessage(id) {
  const msg = await messageRepository.findById(parseInt(id, 10));
  if (!msg) throw new NotFoundError('Message not found.');
  return msg;
}

async function markRead(id, isRead) {
  const msg = await messageRepository.findById(parseInt(id, 10));
  if (!msg) throw new NotFoundError('Message not found.');
  await messageRepository.markRead(parseInt(id, 10), Boolean(isRead));
}

async function removeMessage(id) {
  const msg = await messageRepository.findById(parseInt(id, 10));
  if (!msg) throw new NotFoundError('Message not found.');
  await messageRepository.remove(parseInt(id, 10));
}

module.exports = { sendMessage, listMessages, getMessage, markRead, removeMessage, ValidationError, NotFoundError };
