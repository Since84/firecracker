require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple welcome
app.get('/', (_req, res) => res.json({ service: 'firecracker-api', version: 1 }));

// Routers
const teamsRouter = require('./routes.teams');
const playersRouter = require('./routes.players');
const drillsRouter = require('./routes.drills');
const practicePlansRouter = require('./routes.practicePlans');
const gamesRouter = require('./routes.games');

app.use('/api/teams', teamsRouter);
app.use('/api/players', playersRouter);
app.use('/api/drills', drillsRouter);
app.use('/api/practice-plans', practicePlansRouter);
app.use('/api/games', gamesRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'firecracker-api' });
});

app.get('/api/greeting', (_req, res) => {
  res.json({ message: 'Welcome to Firecracker API' });
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
