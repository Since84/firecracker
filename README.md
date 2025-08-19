# Firecracker Monorepo

Full-stack JavaScript app with a web frontend, backend API, and mobile app.

- Web: Next.js + Tailwind CSS + DaisyUI (theme: bumblebee)
- API: Express.js
- Mobile: Expo (React Native) + NativeWind (Tailwind)

## Prerequisites
- Node.js 20+ and npm

## Quick start

### 1) Install deps
```bash
npm install
```

### 2) Env
Copy `web/.env.example` to `web/.env.local` and adjust if needed.

### 3) Run
- API (http://localhost:4000):
```bash
npm run dev:api
```
- Web (http://localhost:3000):
```bash
npm run dev:web
```
- Mobile (web preview):
```bash
npm run dev:mobile
```

Or run API+Web together:
```bash
npm run dev
```

## Notes
- DaisyUI uses the `bumblebee` theme (see `web/tailwind.config.js`).
- Mobile styling via NativeWind; see `mobile/babel.config.js` and `mobile/tailwind.config.js`.
