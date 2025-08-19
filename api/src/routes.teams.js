const express = require('express');
const { getDB, setDB, genId } = require('./db');

const router = express.Router();

// List teams
router.get('/', (req, res) => {
  const { teams } = getDB();
  res.json(teams);
});

// Create team
router.post('/', (req, res) => {
  const { name, season = new Date().getFullYear(), division = '8U', coach = {} } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name required' });
  const db = getDB();
  const team = { id: genId('t_'), name, season, division, coach, createdAt: new Date().toISOString() };
  db.teams.push(team);
  setDB(db);
  res.status(201).json(team);
});

// Get team
router.get('/:id', (req, res) => {
  const db = getDB();
  const team = db.teams.find(t => t.id === req.params.id);
  if (!team) return res.status(404).json({ error: 'not found' });
  res.json(team);
});

// Update team
router.put('/:id', (req, res) => {
  const db = getDB();
  const idx = db.teams.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.teams[idx] = { ...db.teams[idx], ...req.body, updatedAt: new Date().toISOString() };
  setDB(db);
  res.json(db.teams[idx]);
});

// Delete team
router.delete('/:id', (req, res) => {
  const db = getDB();
  const before = db.teams.length;
  db.teams = db.teams.filter(t => t.id !== req.params.id);
  setDB(db);
  res.json({ deleted: before - db.teams.length });
});

module.exports = router;
