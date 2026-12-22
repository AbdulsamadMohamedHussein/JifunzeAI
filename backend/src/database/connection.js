const { DatabaseSync } = require("node:sqlite");

const env = require("../config/env");

let database = null;

/**
 * Returns the single SQLite connection used by the API process.
 * The connection is opened lazily so tests and scripts can control startup.
 */
function getDatabase() {
  if (database) return database;

  database = new DatabaseSync(env.databaseFile);

  database.exec("PRAGMA journal_mode = WAL");
  database.exec("PRAGMA foreign_keys = ON");
  database.exec("PRAGMA busy_timeout = 5000");

  return database;
}

function query(sql, params = []) {
  return getDatabase().prepare(sql).all(...params);
}

function queryOne(sql, params = []) {
  const row = getDatabase().prepare(sql).get(...params);
  return row === undefined ? null : row;
}

function execute(sql, params = []) {
  return getDatabase().prepare(sql).run(...params);
}

/**
 * Runs synchronous work inside a single SQLite transaction.
 * Any thrown error rolls the whole unit of work back.
 */
function transaction(work) {
  const db = getDatabase();
  db.exec("BEGIN");

  try {
    const result = work();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function closeDatabase() {
  if (!database) return;
  database.close();
  database = null;
}

module.exports = {
  getDatabase,
  query,
  queryOne,
  execute,
  transaction,
  closeDatabase
};
