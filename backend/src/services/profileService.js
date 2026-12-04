/**
 * Business-logic layer for the site profile.
 */
const profileRepository = require('../repositories/profileRepository');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function optionalUrl(v) {
  if (!v) return null;
  const s = String(v).trim();
  return /^https?:\/\//i.test(s) ? s : null;
}

async function getProfile() {
  const profile = await profileRepository.get();
  return (
    profile || {
      id: null,
      name: 'Abider Mifta',
      title: 'Software Engineer | Full-Stack Web Developer',
      intro: '',
      about: '',
      email: null,
      phone: null,
      location: 'Bishoftu, Ethiopia',
      github_url: null,
      linkedin_url: null,
      cv_file: null,
    }
  );
}

async function updateProfile(body) {
  const { name, title, intro, about, email, phone, location, github_url, linkedin_url, cv_file } = body || {};

  if (!name || !String(name).trim()) {
    throw new ValidationError('Name is required.');
  }
  if (email && !EMAIL_RE.test(email)) {
    throw new ValidationError('Invalid email address.');
  }

  await profileRepository.update({
    name: String(name).slice(0, 100),
    title: String(title || '').slice(0, 200),
    intro: String(intro || '').slice(0, 300),
    about: String(about || '').slice(0, 5000),
    email: email ? String(email) : null,
    phone: phone ? String(phone).slice(0, 30) : null,
    location: String(location || '').slice(0, 100),
    github_url: optionalUrl(github_url),
    linkedin_url: optionalUrl(linkedin_url),
    cv_file: cv_file ? String(cv_file).slice(0, 255) : null,
  });
}

module.exports = { getProfile, updateProfile, ValidationError };
