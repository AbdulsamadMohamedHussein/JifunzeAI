/**
 * Core schema for the JifunzeAI learning platform.
 *
 * Design rules:
 * - Only the child's first name and age are stored. No addresses, no photos,
 *   no birth dates, no school names.
 * - Every table that belongs to a child cascades on delete so "delete my data"
 *   stays a single statement.
 * - Content tables (pictures, stories, quizzes) arrive in the phases that
 *   implement those modules. Migrations are additive, never edited in place.
 */
module.exports = {
  id: "001_core_schema",
  up(db) {
    db.exec(`
      CREATE TABLE parents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT UNIQUE,
        pin_hash TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE languages (
        code TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1))
      );

      CREATE TABLE students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        parent_id INTEGER REFERENCES parents(id) ON DELETE SET NULL,
        name TEXT NOT NULL,
        age INTEGER NOT NULL CHECK (age BETWEEN 4 AND 7),
        level TEXT NOT NULL DEFAULT 'beginner'
          CHECK (level IN ('beginner', 'developing', 'confident', 'advanced')),
        language_code TEXT NOT NULL DEFAULT 'en' REFERENCES languages(code),
        avatar TEXT NOT NULL DEFAULT 'star',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE lesson_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        color TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category_id INTEGER NOT NULL REFERENCES lesson_categories(id) ON DELETE CASCADE,
        slug TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        age_min INTEGER NOT NULL DEFAULT 4 CHECK (age_min BETWEEN 4 AND 7),
        age_max INTEGER NOT NULL DEFAULT 7 CHECK (age_max BETWEEN 4 AND 7),
        difficulty INTEGER NOT NULL DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 4),
        duration_minutes INTEGER NOT NULL DEFAULT 10 CHECK (duration_minutes > 0),
        icon TEXT,
        is_offline_ready INTEGER NOT NULL DEFAULT 0 CHECK (is_offline_ready IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        UNIQUE (category_id, slug),
        CHECK (age_min <= age_max)
      );

      CREATE TABLE learning_activities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        type TEXT NOT NULL
          CHECK (type IN ('listen', 'trace', 'match', 'quiz', 'story', 'conversation', 'song')),
        prompt TEXT NOT NULL,
        content TEXT NOT NULL DEFAULT '{}',
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        status TEXT NOT NULL DEFAULT 'in_progress'
          CHECK (status IN ('in_progress', 'completed')),
        stars INTEGER NOT NULL DEFAULT 0 CHECK (stars BETWEEN 0 AND 3),
        attempts INTEGER NOT NULL DEFAULT 1 CHECK (attempts > 0),
        last_activity_at TEXT NOT NULL DEFAULT (datetime('now')),
        completed_at TEXT,
        UNIQUE (student_id, lesson_id)
      );

      CREATE TABLE achievements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        description TEXT,
        icon TEXT NOT NULL DEFAULT 'star',
        threshold INTEGER NOT NULL DEFAULT 1 CHECK (threshold > 0)
      );

      CREATE TABLE student_rewards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        achievement_id INTEGER NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
        earned_at TEXT NOT NULL DEFAULT (datetime('now')),
        UNIQUE (student_id, achievement_id)
      );

      CREATE TABLE learning_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
        source TEXT NOT NULL DEFAULT 'child'
          CHECK (source IN ('child', 'parent', 'ai')),
        started_at TEXT NOT NULL DEFAULT (datetime('now')),
        ended_at TEXT,
        duration_seconds INTEGER NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0)
      );

      CREATE TABLE parental_settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL UNIQUE REFERENCES students(id) ON DELETE CASCADE,
        daily_limit_minutes INTEGER NOT NULL DEFAULT 30 CHECK (daily_limit_minutes BETWEEN 5 AND 240),
        ai_chat_enabled INTEGER NOT NULL DEFAULT 0 CHECK (ai_chat_enabled IN (0, 1)),
        microphone_enabled INTEGER NOT NULL DEFAULT 0 CHECK (microphone_enabled IN (0, 1)),
        retain_voice_recordings INTEGER NOT NULL DEFAULT 0 CHECK (retain_voice_recordings IN (0, 1)),
        difficulty_mode TEXT NOT NULL DEFAULT 'auto'
          CHECK (difficulty_mode IN ('auto', 'age', 'manual')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      -- Child safety audit trail. Message text is never stored here: only
      -- metadata needed to investigate a safety incident.
      CREATE TABLE ai_interaction_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER REFERENCES students(id) ON DELETE SET NULL,
        event_type TEXT NOT NULL
          CHECK (event_type IN ('answered', 'blocked', 'redirected', 'error')),
        risk_level TEXT NOT NULL DEFAULT 'none'
          CHECK (risk_level IN ('none', 'low', 'medium', 'high')),
        category TEXT,
        latency_ms INTEGER,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_students_parent ON students(parent_id);
      CREATE INDEX idx_lessons_category ON lessons(category_id);
      CREATE INDEX idx_activities_lesson ON learning_activities(lesson_id, sort_order);
      CREATE INDEX idx_progress_student ON progress(student_id, status);
      CREATE INDEX idx_progress_lesson ON progress(lesson_id);
      CREATE INDEX idx_rewards_student ON student_rewards(student_id);
      CREATE INDEX idx_sessions_student ON learning_sessions(student_id, started_at);
      CREATE INDEX idx_ai_events_created ON ai_interaction_events(created_at);
    `);
  }
};
