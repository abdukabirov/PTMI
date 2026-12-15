import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDatabase } from './database.js';

const filename = fileURLToPath(new URL('./ptmi.sqlite', import.meta.url));
const db = openDatabase(filename);
const app = createApp(db);

app.listen(3001, '127.0.0.1', error => {
  if (error) {
    console.error('Cannot start the PTMI API:', error.message);
    db.close();
    process.exitCode = 1;
    return;
  }
  console.log('PTMI API listening at http://127.0.0.1:3001/api/treatments');
  console.log('SQLite database: server/ptmi.sqlite');
});
