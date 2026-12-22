const HttpError = require("../utils/httpError");
const { requireInteger } = require("../utils/validation");

const ACTIVITY_TYPES = ["discover", "listen", "trace", "match", "quiz", "story", "song"];

function parseAttemptInput(body = {}) {
  const activityType = body.activityType;
  const activityKey = typeof body.activityKey === "string" ? body.activityKey.trim() : "";

  if (!ACTIVITY_TYPES.includes(activityType)) {
    throw HttpError.badRequest(`Activity type must be one of: ${ACTIVITY_TYPES.join(", ")}.`);
  }

  if (activityKey.length === 0 || activityKey.length > 80) {
    throw HttpError.badRequest("Activity must be 1 to 80 characters.");
  }

  return {
    studentId: requireInteger(body.studentId, { field: "Learner", min: 1 }),
    lessonId: requireInteger(body.lessonId, { field: "Lesson", min: 1 }),
    activityType,
    activityKey,
    isCorrect: Boolean(body.isCorrect),
    durationMs: requireInteger(body.durationMs ?? 0, { field: "Duration", min: 0, max: 600000 })
  };
}

module.exports = { parseAttemptInput, ACTIVITY_TYPES };
