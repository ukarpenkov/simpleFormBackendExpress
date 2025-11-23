const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) {
    console.error("Ошибка подключения к базе:", err);
  } else {
    console.log("SQLite подключена.");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS workplaces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    hasComputer INTEGER DEFAULT 0,
    ip TEXT
  )
`);

module.exports = db;
