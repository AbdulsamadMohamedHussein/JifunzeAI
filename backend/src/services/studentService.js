const { query, queryOne, execute, transaction } = require("../database/connection");
const HttpError = require("../utils/httpError");

const STUDENT_COLUMNS = `
  id,
  name,
  age,
  level,
  language_code AS language,
  avatar,
  created_at AS createdAt
`;

function getStudent(id) {
  const student = queryOne(`SELECT ${STUDENT_COLUMNS} FROM students WHERE id = ?`, [id]);

  if (!student) {
    throw HttpError.notFound("That learner profile does not exist.", "STUDENT_NOT_FOUND");
  }

  return student;
}

function createStudent({ name, age }) {
  return transaction(() => {
    const result = execute("INSERT INTO students (name, age) VALUES (?, ?)", [name, age]);
    const studentId = Number(result.lastInsertRowid);

    // Every learner starts with the strictest safe defaults: no AI chat,
    // no microphone, no voice retention.
    execute("INSERT INTO parental_settings (student_id) VALUES (?)", [studentId]);

    return getStudent(studentId);
  });
}

function getStudentSummary(id) {
  const student = getStudent(id);

  const totals = queryOne(`
    SELECT
      COALESCE(SUM(stars), 0) AS stars,
      COALESCE(SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END), 0) AS completedLessons,
      COALESCE(SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END), 0) AS inProgressLessons
    FROM progress
    WHERE student_id = ?
  `, [id]);

  const lessonTotal = queryOne("SELECT COUNT(*) AS total FROM lessons");
  const rewards = queryOne("SELECT COUNT(*) AS total FROM student_rewards WHERE student_id = ?", [id]);

  const recent = query(`
    SELECT
      p.lesson_id AS lessonId,
      l.title,
      c.slug AS category,
      p.status,
      p.stars,
      p.last_activity_at AS lastActivityAt
    FROM progress p
    JOIN lessons l ON l.id = p.lesson_id
    JOIN lesson_categories c ON c.id = l.category_id
    WHERE p.student_id = ?
    ORDER BY p.last_activity_at DESC
    LIMIT 5
  `, [id]);

  return {
    student,
    stats: {
      stars: totals.stars,
      completedLessons: totals.completedLessons,
      inProgressLessons: totals.inProgressLessons,
      totalLessons: lessonTotal.total,
      rewards: rewards.total
    },
    recent
  };
}

module.exports = { getStudent, createStudent, getStudentSummary };
