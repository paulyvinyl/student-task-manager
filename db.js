const path = require('path');
const Database = require('better-sqlite3');

// Build the path to student_tasks.db in the project root
const dbPath = path.join(__dirname, 'student_tasks.db');

// Open (or create) the SQLite database
const db = new Database(dbPath);
console.log('Connected to the SQLite database (student_tasks.db).');

// Enable foreign key enforcement in SQLite
db.pragma('foreign_keys = ON');

// Create the Users table if it does not already exist
db.exec(`
  CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
  )
`);

// Create the Tasks table if it does not already exist (for fresh databases)
db.exec(`
  CREATE TABLE IF NOT EXISTS Tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'Pending',
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High')),
    due_date TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(id)
  )
`);

// Upgrade an existing Tasks table safely without losing data
const taskColumns = db.pragma('table_info(Tasks)');
const hasPriority = taskColumns.some((col) => col.name === 'priority');
const hasDueDate = taskColumns.some((col) => col.name === 'due_date');

if (!hasPriority || !hasDueDate) {
  const migrateTasksTable = db.transaction(() => {
    if (!hasPriority) {
      db.exec(
        "ALTER TABLE Tasks ADD COLUMN priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High'))"
      );
    }

    if (!hasDueDate) {
      db.exec('ALTER TABLE Tasks ADD COLUMN due_date TEXT');
    }
  });

  migrateTasksTable();
}

console.log('Database tables (Users and Tasks) are ready.');

// Export the database connection for use in other files
module.exports = db;
