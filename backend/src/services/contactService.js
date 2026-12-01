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

async function sendMessage({ name, email, subject, message }) {
  if (!name || !email || !subject || !message) {
    throw new ValidationError('All fields are required.');
  }
  if (!EMAIL_RE.test(email)) {
    throw new ValidationError('Invalid email address.');
  }

  await messageRepository.create({
    name: String(name).slice(0, 100),
    email: String(email).slice(0, 255),
    subject: String(subject).slice(0, 200),
    message: String(message),
  });
}

module.exports = { sendMessage, ValidationError };
