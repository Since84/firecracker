const express = require('express');
const { getDB, setDB, genId } = require('./db');

const router = express.Router();

// Practice plan model
// { id, teamId, date, title, durationMins, segments: [{ type: 'team'|'stations', durationMins, drills: [{ drillId, station?: number, notes?: string }] }], notes }

// List practice plans (optional by team)
router.get('/', (req, res) => {
  const { teamId } = req.query;
  const { practicePlans } = getDB();
  const result = teamId ? practicePlans.filter(p => p.teamId === teamId) : practicePlans;
  res.json(result);
});

// Create practice plan
router.post('/', (req, res) => {
  const { teamId, date, title = 'Practice', durationMins = 90, segments = [], notes = '' } = req.body || {};
  if (!teamId || !date) return res.status(400).json({ error: 'teamId and date required' });
  const db = getDB();
  const plan = { id: genId('pr_'), teamId, date, title, durationMins, segments, notes, createdAt: new Date().toISOString() };
  db.practicePlans.push(plan);
  setDB(db);
  res.status(201).json(plan);
});

// Get plan
router.get('/:id', (req, res) => {
  const db = getDB();
  const plan = db.practicePlans.find(p => p.id === req.params.id);
  if (!plan) return res.status(404).json({ error: 'not found' });
  res.json(plan);
});

// Update plan
router.put('/:id', (req, res) => {
  const db = getDB();
  const idx = db.practicePlans.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.practicePlans[idx] = { ...db.practicePlans[idx], ...req.body, updatedAt: new Date().toISOString() };
  setDB(db);
  res.json(db.practicePlans[idx]);
});

// Delete plan
router.delete('/:id', (req, res) => {
  const db = getDB();
  const before = db.practicePlans.length;
  db.practicePlans = db.practicePlans.filter(p => p.id !== req.params.id);
  setDB(db);
  res.json({ deleted: before - db.practicePlans.length });
});

module.exports = router;
