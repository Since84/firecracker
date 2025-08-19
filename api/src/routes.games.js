const express = require('express');
const { getDB, setDB, genId } = require('./db');

const router = express.Router();

// Game model sketch
// { id, teamId, opponent, date, lineup: [{ inning, battingOrder: [playerId], fieldAssignments: { P, C, 1B, 2B, 3B, SS, LF, CF, RF, SUB?: playerIds } }], stats: { [playerId]: { atBats, hits, runs, rbi, walks, strikeouts, pitchesThrown, stolenBases } }, notes }

// List games (optional by team)
router.get('/', (req, res) => {
  const { teamId } = req.query;
  const { games } = getDB();
  const result = teamId ? games.filter(g => g.teamId === teamId) : games;
  res.json(result);
});

// Create game
router.post('/', (req, res) => {
  const { teamId, opponent = 'Opponent', date, lineup = [], stats = {}, notes = '' } = req.body || {};
  if (!teamId || !date) return res.status(400).json({ error: 'teamId and date required' });
  const db = getDB();
  const game = { id: genId('g_'), teamId, opponent, date, lineup, stats, notes, createdAt: new Date().toISOString() };
  db.games.push(game);
  setDB(db);
  res.status(201).json(game);
});

// Get game
router.get('/:id', (req, res) => {
  const db = getDB();
  const game = db.games.find(g => g.id === req.params.id);
  if (!game) return res.status(404).json({ error: 'not found' });
  res.json(game);
});

// Update game
router.put('/:id', (req, res) => {
  const db = getDB();
  const idx = db.games.findIndex(g => g.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.games[idx] = { ...db.games[idx], ...req.body, updatedAt: new Date().toISOString() };
  setDB(db);
  res.json(db.games[idx]);
});

// Delete game
router.delete('/:id', (req, res) => {
  const db = getDB();
  const before = db.games.length;
  db.games = db.games.filter(g => g.id !== req.params.id);
  setDB(db);
  res.json({ deleted: before - db.games.length });
});

module.exports = router;
