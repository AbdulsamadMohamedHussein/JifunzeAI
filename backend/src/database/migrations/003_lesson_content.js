/**
 * Lesson content now lives in the database so it can grow, be translated and
 * be edited without rebuilding the interface. The payload keeps the exact shape
 * the lesson pages already understand: an array of items or groups of items.
 */
module.exports = {
  id: "003_lesson_content",
  up({ exec }) {
    exec(`
      CREATE TABLE lesson_content (
        lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        language_code TEXT NOT NULL REFERENCES languages(code) ON DELETE CASCADE,
        payload TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        PRIMARY KEY (lesson_id, language_code)
      );
    `);
  }
};
