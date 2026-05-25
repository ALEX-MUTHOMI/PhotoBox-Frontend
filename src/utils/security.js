/**
 * Strips HTML tags from a user-supplied string to prevent XSS in text rendering.
 * @param {string} raw
 * @returns {string}
 */
export function sanitizeText(raw) {
  if (typeof raw !== 'string') return '';
  return raw.replace(/<[^>]*>/g, '').trim();
}

/**
 * Validates that a filename does not contain path traversal sequences.
 * @param {string} filename
 * @returns {boolean}
 */
export function isSafeFilename(filename) {
  if (typeof filename !== 'string' || !filename) return false;
  return !/(\.\.[\/\\]|[<>:"|?*])/.test(filename);
}

export function safeRouteParam(value) {
  const normalized = sanitizeText(value);
  return normalized.replace(/[^a-zA-Z0-9-_:/]/g, "");
}

export function redactToken(token) {
  if (!token) {
    return "";
  }

  const text = String(token);
  if (text.length <= 8) {
    return "********";
  }

  return `${text.slice(0, 4)}...${text.slice(-4)}`;
}
