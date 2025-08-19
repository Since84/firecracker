# Firecracker API

This is the backend API for the Firecracker app, built with Express.js.

## Coach Suite Endpoints

- GET / -> service info
- GET /api/health -> health check
- Teams: GET/POST /api/teams, GET/PUT/DELETE /api/teams/:id
- Players: GET/POST /api/players?teamId=, GET/PUT/DELETE /api/players/:id
- Drills: GET/POST /api/drills, GET/PUT/DELETE /api/drills/:id
- Practice Plans: GET/POST /api/practice-plans?teamId=, GET/PUT/DELETE /api/practice-plans/:id
- Games: GET/POST /api/games?teamId=, GET/PUT/DELETE /api/games/:id

## Getting Started

```bash
cd api
npm install
node src/index.js
```

## Tech Stack
- Node.js
- Express.js
- CORS
- dotenv

## Data Persistence (Dev)

For local development, data is stored in `api/data/db.json`. It's a simple JSON file managed by the API. Not suitable for production.
