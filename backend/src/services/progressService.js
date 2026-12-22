const { query, queryOne, execute } = require("../database/connection");
const HttpError = require("../utils/httpError");

function recordProgress({ studentId, lessonId, stars, completed }) {
  const student = queryOne("SELECT id FROM students WHERE id = ?", [studentId]);
  if (!student) {
    throw HttpError.notFound("That learner profile does not exist.", "STUDENT_NOT_FOUND");
  }

  const lesson = queryOne("SELECT id FROM lessons WHERE id = ?", [lessonId]);
  if (!lesson) {
    throw HttpError.notFound("That lesson does not exist.", "LESSON_NOT_FOUND");
  }

  const status = completed ? "completed" : "in_progress";

  // One row per learner and lesson. Repeating a lesson increases attempts and
  // keeps the best star score instead of creating duplicate rows.
  execute(`
    INSERT INTO progress (student_id, lesson_id, status, stars, attempts, last_activity_at, completed_at)
    VALUES (?, ?, ?, ?, 1, datetime('now'), CASE WHEN ? = 'completed' THEN datetime('now') ELSE NULL END)
    ON CONFLICT(student_id, lesson_id) DO UPDATE SET
      status = excluded.status,
      stars = MAX(progress.stars, excluded.stars),
      attempts = progress.attempts + 1,
      last_activity_at = excluded.last_activity_at,
      completed_at = COALESCE(progress.completed_at, excluded.completed_at)
  `, [studentId, lessonId, status, stars, status]);

  return queryOne(`
    SELECT
      id,
      student_id AS studentId,
      lesson_id AS lessonId,
      status,
      stars,
      attempts,
      last_activity_at AS lastActivityAt,
      completed_at AS completedAt
    FROM progress
    WHERE student_id = ? AND lesson_id = ?
  `, [studentId, lessonId]);
}

function listProgress(studentId) {
  const student = queryOne("SELECT id FROM students WHERE id = ?", [studentId]);
  if (!student) {
    throw HttpError.notFound("That learner profile does not exist.", "STUDENT_NOT_FOUND");
  }

  return query(`
    SELECT
      p.id,
      p.lesson_id AS lessonId,
      p.status,
      p.stars,
      p.attempts,
      p.last_activity_at AS lastActivityAt,
      p.completed_at AS completedAt,
      l.title,
      l.icon,
      c.slug AS category,
      c.name AS categoryName
    FROM progress p
    JOIN lessons l ON l.id = p.lesson_id
    JOIN lesson_categories c ON c.id = l.category_id
    WHERE p.student_id = ?
    ORDER BY p.last_activity_at DESC
  `, [studentId]);
}

module.exports = { recordProgress, listProgress };
