const HttpError = require("./httpError");

// Letters, combining marks, spaces, apostrophes, hyphens and full stops.
// This accepts Kenyan and international names while rejecting markup,
// emoji and other unexpected input from reaching the database.
const PERSON_NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u;

function requireName(value, { field = "Name", max = 40 } = {}) {
  if (typeof value !== "string") {
    throw HttpError.badRequest(`${field} is required.`);
  }

  const name = value.trim().replace(/\s+/g, " ");

  if (name.length === 0) {
    throw HttpError.badRequest(`${field} is required.`);
  }

  if (name.length > max) {
    throw HttpError.badRequest(`${field} must be ${max} characters or fewer.`);
  }

  if (!PERSON_NAME_PATTERN.test(name)) {
    throw HttpError.badRequest(`${field} can only contain letters, spaces, hyphens and apostrophes.`);
  }

  return name;
}

function requireInteger(value, { field = "Value", min, max } = {}) {
  const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;

  if (!Number.isInteger(number)) {
    throw HttpError.badRequest(`${field} must be a whole number.`);
  }

  if (min !== undefined && number < min) {
    throw HttpError.badRequest(`${field} must be at least ${min}.`);
  }

  if (max !== undefined && number > max) {
    throw HttpError.badRequest(`${field} must be at most ${max}.`);
  }

  return number;
}

function requireRouteId(value, { field = "Identifier" } = {}) {
  return requireInteger(value, { field, min: 1 });
}

module.exports = { requireName, requireInteger, requireRouteId };
