import { Router } from 'express';

function validateTreatment(req, res, next) {
  const fields = ['id', 'type', 'name', 'startDate'];
  if (!fields.every(key => typeof req.body?.[key] === 'string' && req.body[key].trim())) {
    return res.status(400).json({ error: 'Complete all four fields.' });
  }
  const [id, type, name, startDate] = fields.map(key => req.body[key].trim());
  if (!/^[A-Za-z0-9_-]{1,32}$/.test(id) || type.length > 60 || name.length > 120) {
    return res.status(400).json({ error: 'Check the ID and field lengths.' });
  }
  const date = new Date(startDate);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || startDate.startsWith('0000') ||
      !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== startDate) {
    return res.status(400).json({ error: 'Enter a valid date in YYYY-MM-DD format.' });
  }
  req.treatment = { id, type, name, startDate };
  next();
}

export function treatmentRoutes(db) {
  const router = Router();
  const select = 'SELECT id, type, name, start_date AS startDate FROM treatments';
  const all = db.prepare(select + ' ORDER BY id');
  const byType = db.prepare(select + ' WHERE type = ? ORDER BY id');
  const types = db.prepare('SELECT DISTINCT type FROM treatments ORDER BY type');
  const count = db.prepare('SELECT COUNT(*) AS total FROM treatments');
  const insert = db.prepare(`
    INSERT INTO treatments (id, type, name, start_date)
    VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING
  `);
  const update = db.prepare('UPDATE treatments SET type = ?, name = ?, start_date = ? WHERE id = ?');
  const remove = db.prepare('DELETE FROM treatments WHERE id = ?');

  router.get('/', (req, res) => {
    const { type } = req.query;
    if (type !== undefined && typeof type !== 'string') {
      return res.status(400).json({ error: 'Choose one treatment type.' });
    }
    res.json({
      records: type ? byType.all(type) : all.all(),
      types: types.all().map(row => row.type),
      total: count.get().total,
    });
  });

  router.post('/', validateTreatment, (req, res) => {
    const { id, type, name, startDate } = req.treatment;
    if (!insert.run(id, type, name, startDate).changes) {
      return res.status(409).json({ error: 'This treatment ID already exists.' });
    }
    res.status(201).json(req.treatment);
  });

  router.put('/:id', validateTreatment, (req, res) => {
    const { id, type, name, startDate } = req.treatment;
    if (req.params.id !== id) {
      return res.status(400).json({ error: 'The treatment ID cannot change.' });
    }
    if (!update.run(type, name, startDate, id).changes) {
      return res.status(404).json({ error: 'Treatment not found.' });
    }
    res.json(req.treatment);
  });

  router.delete('/:id', (req, res) => {
    if (!remove.run(req.params.id).changes) {
      return res.status(404).json({ error: 'Treatment not found.' });
    }
    res.status(204).end();
  });
  return router;
}
