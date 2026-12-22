const aiService = require("../services/aiService");
const lessonService = require("../services/lessonService");
const studentService = require("../services/studentService");
const HttpError = require("../utils/httpError");
const { parseSuggestion } = require("../validators/aiValidator");

/**
 * The only thing the online teacher may do: pick one existing lesson and add a
 * short encouragement. It is refused unless a parent switched it on for that
 * child, and refused again if this computer has no key.
 */
async function suggest(req, res) {
  const { studentId, language, interest } = parseSuggestion(req.body);

  studentService.getStudent(studentId);

  if (!studentService.isAiChatEnabled(studentId)) {
    throw HttpError.forbidden(
      "A parent has not switched on the online teacher for this child.",
      "AI_DISABLED"
    );
  }

  const lessons = lessonService.listLessons();
  const suggestion = await aiService.suggestLesson({ studentId, language, interest, lessons });

  res.json(suggestion);
}

module.exports = { suggest };
