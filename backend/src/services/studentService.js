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

// Learning levels shown on the home screen. Stars are the only currency, and
// children never lose a level for making a mistake.
const LEVELS = [
  { level: 1, name: "Little Explorer", stars: 0 },
  { level: 2, name: "Curious Learner", stars: 5 },
  { level: 3, name: "Clever Discoverer", stars: 15 },
  { level: 4, name: "Young Champion", stars: 30 }
];

function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Consecutive learning days ending today (or yesterday, so a streak survives the night). */
function countStreak(dayStrings) {
  const days = new Set(dayStrings);
  if (days.size === 0) return { days: 0, activeToday: false };

  const today = new Date();
  const cursor = new Date(today);

  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor))) return { days: 0, activeToday: false };
  }

  const activeToday = days.has(dayKey(today));
  let total = 0;

  while (days.has(dayKey(cursor))) {
    total += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { days: total, activeToday };
}

function getLevel(stars) {
  const current = LEVELS.filter((entry) => stars >= entry.stars).pop() || LEVELS[0];
  const next = LEVELS.find((entry) => entry.stars > stars) || null;

  return {
    level: current.level,
    name: current.name,
    starsIntoLevel: stars - current.stars,
    nextName: next ? next.name : null,
    starsToNextLevel: next ? next.stars - stars : 0
  };
}

/**
 * Everything the learning home needs in one request: greeting data, level,
 * streak, today's goal and the lesson to continue.
 */
/**
 * The online teacher is opt-in per child: the parent area writes
 * `ai_chat_enabled`, and the setting alone is not enough — the key must also
 * exist on this computer.
 */
function isAiChatEnabled(id) {
  const row = queryOne(
    "SELECT ai_chat_enabled AS enabled FROM parental_settings WHERE student_id = ?",
    [id]
  );

  return Boolean(row?.enabled);
}

function getStudentHome(id) {
  const student = getStudent(id);

  const totals = queryOne(`
    SELECT
      COALESCE(SUM(stars), 0) AS stars,
      COALESCE(SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END), 0) AS completedLessons,
      COALESCE(SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END), 0) AS inProgressLessons
    FROM progress
    WHERE student_id = ?
  `, [id]);

  const totalLessons = queryOne("SELECT COUNT(*) AS total FROM lessons").total;

  const continueLearning = queryOne(`
    SELECT
      p.lesson_id AS lessonId,
      l.slug,
      l.title,
      l.icon,
      l.duration_minutes AS durationMinutes,
      c.slug AS category,
      c.name AS categoryName,
      p.status,
      p.stars,
      p.last_activity_at AS lastActivityAt
    FROM progress p
    JOIN lessons l ON l.id = p.lesson_id
    JOIN lesson_categories c ON c.id = l.category_id
    WHERE p.student_id = ?
    ORDER BY p.last_activity_at DESC
    LIMIT 1
  `, [id]);

  const days = query(`
    SELECT DISTINCT date(last_activity_at, 'localtime') AS day
    FROM progress
    WHERE student_id = ?
    ORDER BY day DESC
  `, [id]).map((row) => row.day);

  const lessonsToday = queryOne(`
    SELECT COUNT(*) AS total
    FROM progress
    WHERE student_id = ? AND date(last_activity_at, 'localtime') = date('now', 'localtime')
  `, [id]).total;

  const minutesToday = Math.round(queryOne(`
    SELECT COALESCE(SUM(duration_seconds), 0) AS seconds
    FROM learning_sessions
    WHERE student_id = ? AND date(started_at, 'localtime') = date('now', 'localtime')
  `, [id]).seconds / 60);

  // The area with the fewest completed lessons is recommended next, so the
  // child keeps a balanced curriculum instead of replaying one favourite.
  const recommendation = queryOne(`
    SELECT c.slug, c.name, COUNT(p.id) AS completed
    FROM lesson_categories c
    LEFT JOIN lessons l ON l.category_id = c.id
    LEFT JOIN progress p
      ON p.lesson_id = l.id AND p.student_id = ? AND p.status = 'completed'
    GROUP BY c.id
    ORDER BY completed ASC, c.sort_order ASC
    LIMIT 1
  `, [id]);

  return {
    student,
    stats: {
      stars: totals.stars,
      completedLessons: totals.completedLessons,
      inProgressLessons: totals.inProgressLessons,
      totalLessons
    },
    level: getLevel(totals.stars),
    streak: countStreak(days),
    today: {
      lessons: lessonsToday,
      minutes: minutesToday,
      goalLessons: 1
    },
    continueLearning,
    recommendation: recommendation || null,
    ai: {
      enabled: isAiChatEnabled(id),
      configured: require("./aiService").isConfigured()
    }
  };
}

module.exports = { getStudent, createStudent, getStudentSummary, getStudentHome, isAiChatEnabled };
