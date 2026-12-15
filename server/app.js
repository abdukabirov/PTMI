import express from 'express';
import { treatmentRoutes } from './routes/treatments.js';

export function createApp(db) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.use('/api/treatments', treatmentRoutes(db));
  app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
  app.use((error, req, res, next) => {
    if (error.status === 413) {
      return res.status(413).json({ error: 'Request body is too large.' });
    }
    if (error.status >= 400 && error.status < 500) {
      return res.status(error.status).json({ error: 'Invalid request.' });
    }
    console.error(error.message);
    res.status(500).json({ error: 'Could not process the treatment request.' });
  });
  return app;
}
