/**
 * Social profile URL configuration.
 */
export const GITHUB_URL = 'https://github.com/Urbesh';
export const LINKEDIN_URL = '';
export const INSTAGRAM_URL = 'https://www.instagram.com/itz_shoyo/';
export const CONTACT_EMAIL = 'urbeshmondal@gmail.com';
export const EMAIL_URL = `mailto:${CONTACT_EMAIL}`;
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;

export function isConfiguredExternalUrl(url) {
  return /^https?:\/\//i.test(url.trim());
}

export function isConfiguredMailtoUrl(url) {
  return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+/i.test(url.trim());
}
