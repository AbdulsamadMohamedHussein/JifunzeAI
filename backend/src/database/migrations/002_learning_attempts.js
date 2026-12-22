/**
 * Every answer a child gives inside the lesson player is stored here.
 * Progress answers "did the child finish the lesson?"; attempts answer
 * "what exactly did they practise, and where did they struggle?" which the
 * parent report needs.
 */
module.exports = {
  id: "002_learning_attempts",
  up({ exec }) {
    exec(`
      CREATE TABLE learning_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        activity_type TEXT NOT NULL
          CHECK (activity_type IN ('discover', 'listen', 'trace', 'match', 'quiz', 'story', 'song')),
        activity_key TEXT NOT NULL,
        is_correct INTEGER NOT NULL DEFAULT 0 CHECK (is_correct IN (0, 1)),
        duration_ms INTEGER NOT NULL DEFAULT 0 CHECK (duration_ms >= 0),
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_attempts_student ON learning_attempts(student_id, created_at);
      CREATE INDEX idx_attempts_lesson ON learning_attempts(lesson_id);
      CREATE INDEX idx_attempts_key ON learning_attempts(student_id, activity_key);
    `);
  }
};
