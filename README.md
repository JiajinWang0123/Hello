# Hello

A small Node.js + Express web app used to exercise the Cloud Agent development
environment end to end. It serves a modern greeting UI backed by a tiny JSON API.

## Requirements

- Node.js >= 20 (repo is developed against Node 22)

## Getting started

```bash
npm install        # install dependencies
npm start          # start the server on http://localhost:3000
npm run dev        # start with auto-reload (node --watch)
npm test           # run the test suite (node --test)
```

## API

| Method | Path                 | Description                                  |
| ------ | -------------------- | -------------------------------------------- |
| GET    | `/api/health`        | Health probe, returns `{ status, uptime }`.  |
| GET    | `/api/hello?name=Ada`| Returns `{ message: "Hello, Ada!", name }`.  |

The `PORT` and `HOST` environment variables override the default bind address.

## Project layout

```
public/        static frontend (HTML, CSS, JS)
src/app.js     Express app factory (imported by tests)
src/server.js  server bootstrap / entry point
test/          node:test API tests
```
