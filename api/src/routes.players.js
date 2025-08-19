const express = require('express');
const { getDB, setDB, genId } = require('./db');

const router = express.Router();

// List players (optionally by teamId)
router.get('/', (req, res) => {
  const { teamId } = req.query;
  const { players } = getDB();
  const result = teamId ? players.filter(p => p.teamId === teamId) : players;
  res.json(result);
});

// Create player
router.post('/', (req, res) => {
  const { teamId, firstName, lastName, number, positions = [] } = req.body || {};
  if (!teamId || !firstName || !lastName) return res.status(400).json({ error: 'teamId, firstName, lastName required' });
  const db = getDB();
  const player = { id: genId('p_'), teamId, firstName, lastName, number, positions, createdAt: new Date().toISOString(), notes: '' };
  db.players.push(player);
  setDB(db);
  res.status(201).json(player);
});

// Get player
router.get('/:id', (req, res) => {
  const db = getDB();
  const player = db.players.find(p => p.id === req.params.id);
  if (!player) return res.status(404).json({ error: 'not found' });
  res.json(player);
});

// Update player
router.put('/:id', (req, res) => {
  const db = getDB();
  const idx = db.players.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.players[idx] = { ...db.players[idx], ...req.body, updatedAt: new Date().toISOString() };
  setDB(db);
  res.json(db.players[idx]);
});

// Delete player
router.delete('/:id', (req, res) => {
  const db = getDB();
  const before = db.players.length;
  db.players = db.players.filter(p => p.id !== req.params.id);
  setDB(db);
  res.json({ deleted: before - db.players.length });
});

module.exports = router;
