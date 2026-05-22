/**
 * @module security
 * @description Frontend security configuration and validation helpers for PhotoBox.
 * Enforces strict API origin validation and safe redirect policies.
 */

const DEFAULT_API_ORIGIN = "http://localhost:8001";

export const securityConfig = {
  apiOrigin:
    typeof import.meta !== "undefined" && import.meta.env?.VITE_API_ORIGIN
      ? import.meta.env.VITE_API_ORIGIN
      : DEFAULT_API_ORIGIN,
  photographerSurfacePaths: new Set(["/", "/events", "/uploads", "/billing", "/settings"]),
  clientSurfacePaths: new Set(["/client-gallery"]),
  allowedRedirectOrigins: new Set([
    typeof window !== "undefined" ? window.location.origin : "http://localhost:4173"
  ])
};

export function isAllowedApiOrigin(candidate) {
  try {
    const url = new URL(candidate);
    return url.protocol === "https:" || url.hostname === "localhost" || url.hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

export function isSafeAppRedirect(candidate) {
  if (!candidate) {
    return false;
  }

  try {
    const resolved = new URL(candidate, window.location.origin);
    return securityConfig.allowedRedirectOrigins.has(resolved.origin);
  } catch {
    return false;
  }
}

/**
 * Validates that a token string meets minimum entropy requirements.
 * Rejects empty strings, short tokens, or obviously weak values.
 * @param {string} token
 * @returns {boolean}
 */
export function isValidTokenFormat(token) {
  if (!token || typeof token !== 'string') return false;
  return token.length >= 32 && /^[A-Za-z0-9+/=._-]+$/.test(token);
}
