const HttpError = require("../utils/httpError");

/** Small, strict body for the optional online teacher. */
function parseSuggestion(body = {}) {
  const studentId = Number(body.studentId);

  if (!Number.isInteger(studentId) || studentId <= 0) {
    throw HttpError.badRequest("A learner is required for a teacher suggestion.");
  }

  const language = body.language === "sw" ? "sw" : "en";

  // The interest is only there to pick a lesson, so it is trimmed hard and can
  // never carry a name or a sentence the model might echo back.
  const interest = typeof body.interest === "string"
    ? body.interest.replace(/[\r\n]+/g, " ").replace(/[^\p{L}\p{N} .,'-]/gu, "").slice(0, 60).trim()
    : "";

  return { studentId, language, interest };
}

module.exports = { parseSuggestion };
