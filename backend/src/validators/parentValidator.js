const HttpError = require("../utils/httpError");
const { requireInteger } = require("../utils/validation");

const DIFFICULTY_MODES = ["auto", "age", "manual"];

function parseSettings(body = {}) {
  const patch = {};

  if (body.dailyLimitMinutes !== undefined) {
    patch.dailyLimitMinutes = requireInteger(body.dailyLimitMinutes, {
      field: "Daily limit",
      min: 5,
      max: 240
    });
  }

  for (const key of ["aiChatEnabled", "microphoneEnabled", "retainVoiceRecordings"]) {
    if (body[key] !== undefined) {
      if (typeof body[key] !== "boolean") {
        throw HttpError.badRequest(`${key} must be true or false.`);
      }
      patch[key] = body[key];
    }
  }

  if (body.difficultyMode !== undefined) {
    if (!DIFFICULTY_MODES.includes(body.difficultyMode)) {
      throw HttpError.badRequest(`Difficulty mode must be one of: ${DIFFICULTY_MODES.join(", ")}.`);
    }
    patch.difficultyMode = body.difficultyMode;
  }

  return patch;
}

module.exports = { parseSettings, DIFFICULTY_MODES };
