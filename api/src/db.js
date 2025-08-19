const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

// Ensure data dir exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const defaultDB = {
  teams: [],
  players: [],
  drills: [],
  practicePlans: [],
  games: []
};

/** @type {import('fs').FSWatcher | null} */
let watcher = null;

function loadDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultDB, null, 2), 'utf-8');
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw || '{}');
  } catch (e) {
    console.error('Failed to load DB, using default in-memory', e);
    return JSON.parse(JSON.stringify(defaultDB));
  }
}

let state = loadDB();

function saveDB() {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to save DB', e);
  }
}

function resetDB() {
  state = JSON.parse(JSON.stringify(defaultDB));
  saveDB();
}

function getDB() {
  return state;
}

function setDB(newState) {
  state = newState;
  saveDB();
}

function genId(prefix = '') {
  const rnd = Math.random().toString(36).slice(2, 8);
  return `${prefix}${Date.now().toString(36)}${rnd}`;
}

module.exports = {
  getDB,
  setDB,
  saveDB,
  resetDB,
  genId,
  DB_PATH,
};
