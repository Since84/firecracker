const express = require('express');
const { getDB, setDB, genId } = require('./db');

const router = express.Router();

// List drills
router.get('/', (_req, res) => {
  const { drills } = getDB();
  res.json(drills);
});

// Create drill
router.post('/', (req, res) => {
  const { name, description = '', videoUrl = '', tags = [] } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name required' });
  const db = getDB();
  const drill = { id: genId('d_'), name, description, videoUrl, tags, createdAt: new Date().toISOString() };
  db.drills.push(drill);
  setDB(db);
  res.status(201).json(drill);
});

// Get drill
router.get('/:id', (req, res) => {
  const db = getDB();
  const drill = db.drills.find(d => d.id === req.params.id);
  if (!drill) return res.status(404).json({ error: 'not found' });
  res.json(drill);
});

// Update drill
router.put('/:id', (req, res) => {
  const db = getDB();
  const idx = db.drills.findIndex(d => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.drills[idx] = { ...db.drills[idx], ...req.body, updatedAt: new Date().toISOString() };
  setDB(db);
  res.json(db.drills[idx]);
});

// Delete drill
router.delete('/:id', (req, res) => {
  const db = getDB();
  const before = db.drills.length;
  db.drills = db.drills.filter(d => d.id !== req.params.id);
  setDB(db);
  res.json({ deleted: before - db.drills.length });
});

module.exports = router;
