const crypto = require("node:crypto");

const { query, queryOne, execute } = require("../database/connection");
const HttpError = require("../utils/httpError");

const PIN_PATTERN = /^\d{4,6}$/;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;
const TOKEN_TTL_MS = 30 * 60 * 1000;

// Parent sessions live in memory only: closing the app locks the parent area.
const sessions = new Map();
const failures = new Map();

function getOrCreateParent() {
  const existing = queryOne("SELECT id, full_name AS fullName, email, pin_hash AS pinHash FROM parents ORDER BY id LIMIT 1");
  if (existing) return existing;

  execute("INSERT INTO parents (full_name) VALUES (?)", ["Parent"]);
  return queryOne("SELECT id, full_name AS fullName, email, pin_hash AS pinHash FROM parents ORDER BY id LIMIT 1");
}

function hashPin(pin) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(pin, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPin(pin, stored) {
  if (typeof stored !== "string") return false;

  const [scheme, salt, expected] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !expected) return false;

  const derived = crypto.scryptSync(pin, salt, 64);
  const expectedBuffer = Buffer.from(expected, "hex");

  if (expectedBuffer.length !== derived.length) return false;
  return crypto.timingSafeEqual(expectedBuffer, derived);
}

function getStatus() {
  const parent = getOrCreateParent();
  const lock = failures.get(parent.id);

  return {
    pinIsSet: Boolean(parent.pinHash),
    lockedUntil: lock && lock.lockedUntil > Date.now() ? new Date(lock.lockedUntil).toISOString() : null
  };
}

function requirePinFormat(pin) {
  if (!PIN_PATTERN.test(String(pin || ""))) {
    throw HttpError.badRequest("The parent PIN must be 4 to 6 digits.", "INVALID_PIN_FORMAT");
  }
}

function writePin(pin) {
  requirePinFormat(pin);

  const parent = getOrCreateParent();
  execute(
    "UPDATE parents SET pin_hash = ?, updated_at = datetime('now') WHERE id = ?",
    [hashPin(String(pin)), parent.id]
  );
  failures.delete(parent.id);

  return { pinIsSet: true };
}

/**
 * First-run only. Once a PIN exists it can only be replaced by someone who
 * knows it, otherwise a child could simply reset the parent gate.
 */
function setPin(pin) {
  const parent = getOrCreateParent();

  if (parent.pinHash) {
    throw HttpError.conflict("A parent PIN already exists. Enter it to change it.", "PIN_ALREADY_SET");
  }

  return writePin(pin);
}

function changePin(currentPin, nextPin) {
  const parent = getOrCreateParent();

  if (parent.pinHash && !verifyPin(String(currentPin || ""), parent.pinHash)) {
    throw HttpError.badRequest("The current PIN is not correct.", "PIN_INCORRECT");
  }

  return writePin(nextPin);
}

function createSession(parentId) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { parentId, expiresAt: Date.now() + TOKEN_TTL_MS });
  return token;
}

function unlock(pin) {
  const parent = getOrCreateParent();

  if (!parent.pinHash) {
    throw HttpError.badRequest("No parent PIN has been set yet.", "PIN_NOT_SET");
  }

  const record = failures.get(parent.id) || { count: 0, lockedUntil: 0 };

  if (record.lockedUntil > Date.now()) {
    throw HttpError.locked("Too many wrong PINs. Please wait a minute and try again.");
  }

  if (!verifyPin(String(pin || ""), parent.pinHash)) {
    const count = record.count + 1;
    failures.set(parent.id, {
      count,
      lockedUntil: count >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0
    });
    throw HttpError.badRequest("That PIN is not correct.", "PIN_INCORRECT");
  }

  failures.delete(parent.id);
  return { token: createSession(parent.id), expiresAt: new Date(Date.now() + TOKEN_TTL_MS).toISOString() };
}

function requireSession(token) {
  const session = sessions.get(String(token || ""));

  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(String(token || ""));
    throw HttpError.unauthorized("Please enter the parent PIN again.");
  }

  return session.parentId;
}

function revokeSession(token) {
  sessions.delete(String(token || ""));
  return { locked: true };
}

function studentStats(studentId) {
  const totals = queryOne(`
    SELECT
      COALESCE(SUM(stars), 0) AS stars,
      COALESCE(SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END), 0) AS completedLessons,
      COALESCE(SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END), 0) AS inProgressLessons
    FROM progress WHERE student_id = ?
  `, [studentId]);

  const week = queryOne(`
    SELECT
      COUNT(*) AS lessons,
      COALESCE(SUM(duration_seconds), 0) AS seconds
    FROM learning_sessions
    WHERE student_id = ? AND started_at >= datetime('now', '-7 days')
  `, [studentId]);

  const attempts = queryOne(`
    SELECT
      COUNT(*) AS total,
      COALESCE(SUM(is_correct), 0) AS correct
    FROM learning_attempts
    WHERE student_id = ? AND created_at >= datetime('now', '-7 days')
  `, [studentId]);

  const strengths = query(`
    SELECT c.name, COUNT(p.id) AS completed
    FROM lesson_categories c
    JOIN lessons l ON l.category_id = c.id
    JOIN progress p ON p.lesson_id = l.id AND p.student_id = ? AND p.status = 'completed'
    GROUP BY c.id
    ORDER BY completed DESC, c.sort_order ASC
    LIMIT 2
  `, [studentId]);

  const needsPractice = query(`
    SELECT c.name,
           COUNT(a.id) AS attempts,
           COALESCE(SUM(a.is_correct), 0) AS correct
    FROM learning_attempts a
    JOIN lessons l ON l.id = a.lesson_id
    JOIN lesson_categories c ON c.id = l.category_id
    WHERE a.student_id = ?
    GROUP BY c.id
    HAVING COUNT(a.id) > 0
    ORDER BY (CAST(SUM(a.is_correct) AS REAL) / COUNT(a.id)) ASC
    LIMIT 2
  `, [studentId]);

  return {
    stars: totals.stars,
    completedLessons: totals.completedLessons,
    inProgressLessons: totals.inProgressLessons,
    week: {
      lessons: week.lessons,
      minutes: Math.round(week.seconds / 60)
    },
    attempts: {
      total: attempts.total,
      correct: attempts.correct,
      accuracy: attempts.total === 0 ? null : Math.round((attempts.correct / attempts.total) * 100)
    },
    strengths: strengths.map((row) => ({ name: row.name, completed: row.completed })),
    // Only areas that actually need work: a perfect score is never "needs practice",
    // even when it happens to be the child's only data point.
    needsPractice: needsPractice
      .map((row) => ({
        name: row.name,
        attempts: row.attempts,
        accuracy: Math.round((row.correct / row.attempts) * 100)
      }))
      .filter((row) => row.accuracy < 90)
      .slice(0, 2)
      .map((row, index) => ({ ...row, key: `skill-${index}` }))
  };
}

function getOverview() {
  const students = query(`
    SELECT id, name, age, avatar, language_code AS languageCode, created_at AS createdAt
    FROM students
    ORDER BY created_at ASC
  `);

  return {
    students: students.map((student) => ({
      ...student,
      ...studentStats(student.id),
      settings: queryOne(`
        SELECT
          daily_limit_minutes AS dailyLimitMinutes,
          ai_chat_enabled AS aiChatEnabled,
          microphone_enabled AS microphoneEnabled,
          retain_voice_recordings AS retainVoiceRecordings,
          difficulty_mode AS difficultyMode
        FROM parental_settings WHERE student_id = ?
      `, [student.id])
    }))
  };
}

function updateSettings(studentId, patch) {
  const existing = queryOne("SELECT student_id FROM parental_settings WHERE student_id = ?", [studentId]);

  if (!existing) {
    throw HttpError.notFound("That learner profile does not exist.", "STUDENT_NOT_FOUND");
  }

  execute(`
    UPDATE parental_settings SET
      daily_limit_minutes = COALESCE(?, daily_limit_minutes),
      ai_chat_enabled = COALESCE(?, ai_chat_enabled),
      microphone_enabled = COALESCE(?, microphone_enabled),
      retain_voice_recordings = COALESCE(?, retain_voice_recordings),
      difficulty_mode = COALESCE(?, difficulty_mode),
      updated_at = datetime('now')
    WHERE student_id = ?
  `, [
    patch.dailyLimitMinutes ?? null,
    patch.aiChatEnabled === undefined ? null : Number(patch.aiChatEnabled),
    patch.microphoneEnabled === undefined ? null : Number(patch.microphoneEnabled),
    patch.retainVoiceRecordings === undefined ? null : Number(patch.retainVoiceRecordings),
    patch.difficultyMode ?? null,
    studentId
  ]);

  return queryOne(`
    SELECT
      daily_limit_minutes AS dailyLimitMinutes,
      ai_chat_enabled AS aiChatEnabled,
      microphone_enabled AS microphoneEnabled,
      retain_voice_recordings AS retainVoiceRecordings,
      difficulty_mode AS difficultyMode
    FROM parental_settings WHERE student_id = ?
  `, [studentId]);
}

module.exports = {
  getStatus,
  setPin,
  changePin,
  unlock,
  requireSession,
  revokeSession,
  getOverview,
  updateSettings
};
