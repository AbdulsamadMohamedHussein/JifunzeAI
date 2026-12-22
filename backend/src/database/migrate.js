const { getDatabase, execute, query, transaction } = require("./connection");

const migrations = [
  require("./migrations/001_core_schema"),
  require("./migrations/002_learning_attempts"),
  require("./migrations/003_lesson_content")
];

/**
 * Applies every migration that has not been recorded yet.
 * Safe to call on every startup.
 */
function migrate() {
  execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  const applied = new Set(query("SELECT id FROM schema_migrations").map((row) => row.id));
  const db = getDatabase();

  for (const migration of migrations) {
    if (applied.has(migration.id)) continue;

    transaction(() => {
      migration.up({ exec: (sql) => db.exec(sql) });
      execute("INSERT INTO schema_migrations (id) VALUES (?)", [migration.id]);
    });
  }

  return query("SELECT id FROM schema_migrations ORDER BY id").map((row) => row.id);
}

module.exports = { migrate };
