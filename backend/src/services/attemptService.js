const { queryOne, execute } = require("../database/connection");
const HttpError = require("../utils/httpError");

/**
 * Stores one answer from the lesson player. Attempts are the raw material for
 * the parent report (which skills need practice) later in the project.
 */
function recordAttempt(attempt) {
  const student = queryOne("SELECT id FROM students WHERE id = ?", [attempt.studentId]);
  if (!student) {
    throw HttpError.notFound("That learner profile does not exist.", "STUDENT_NOT_FOUND");
  }

  const lesson = queryOne("SELECT id FROM lessons WHERE id = ?", [attempt.lessonId]);
  if (!lesson) {
    throw HttpError.notFound("That lesson does not exist.", "LESSON_NOT_FOUND");
  }

  execute(`
    INSERT INTO learning_attempts
      (student_id, lesson_id, activity_type, activity_key, is_correct, duration_ms)
    VALUES (?, ?, ?, ?, ?, ?)
  `, [
    attempt.studentId,
    attempt.lessonId,
    attempt.activityType,
    attempt.activityKey,
    attempt.isCorrect ? 1 : 0,
    attempt.durationMs
  ]);

  const totals = queryOne(`
    SELECT
      COUNT(*) AS attempts,
      COALESCE(SUM(is_correct), 0) AS correct
    FROM learning_attempts
    WHERE student_id = ? AND lesson_id = ?
  `, [attempt.studentId, attempt.lessonId]);

  return {
    recorded: true,
    lessonTotals: {
      attempts: totals.attempts,
      correct: totals.correct
    }
  };
}

module.exports = { recordAttempt };
