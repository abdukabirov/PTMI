import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

export function openDatabase(filename) {
  const db = new DatabaseSync(filename, { timeout: 5000 });
  try {
    db.exec('BEGIN IMMEDIATE');
    // Initialise once, even if a user later deletes every treatment.
    if (db.prepare('PRAGMA user_version').get().user_version === 0) {
      for (const file of ['schema.sql', 'seed.sql']) {
        db.exec(readFileSync(new URL('./sql/' + file, import.meta.url), 'utf8'));
      }
      db.exec('PRAGMA user_version = 1');
    }
    db.exec('COMMIT');
    return db;
  } catch (error) {
    if (db.isTransaction) db.exec('ROLLBACK');
    db.close();
    throw error;
  }
}
