const Database = require('better-sqlite3');

function createDatabase(path) {
  const database = new Database(path);

  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS treatments (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      treatment_id INTEGER NOT NULL REFERENCES treatments(id),
      start_time TEXT NOT NULL UNIQUE
    );

    INSERT OR IGNORE INTO treatments (id, name, price) VALUES
      (1, 'Šišanje', 1200),
      (2, 'Feniranje', 800),
      (3, 'Farbanje', 3000);
  `);

  return database;
}

module.exports = { createDatabase };
