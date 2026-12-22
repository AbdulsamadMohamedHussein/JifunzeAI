const env = require("../config/env");

const API_ONLY_POLICY = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";

const APP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join("; ");

/**
 * Baseline hardening for every response. The app is local-only, but a
 * defensive posture protects the child using the machine.
 */
function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Permissions-Policy", "microphone=(self), camera=(), geolocation=()");
  res.setHeader("Content-Security-Policy", env.serveFrontend ? APP_POLICY : API_ONLY_POLICY);
  next();
}

module.exports = securityHeaders;
