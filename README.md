# RedSky Challenge Backend

A simple Node.js/TypeScript backend using Express and Prisma (SQLite).

## Prerequisites
- Node.js 22+
- pnpm (recommended)
- VS Code (optional, for using `api.http`)

## Setup
1. Install dependencies:
```bash
pnpm install
```

2. Create environment file:
- Duplicate `.env.example` to `.env`
- Keep the same content or adjust values as needed

## Run the application
Start the development server:
```bash
pnpm dev
```
The server runs on `http://localhost:3000`.

## Run tests
```bash
pnpm test
```
Use `pnpm test:watch` to watch for changes.

## Using api.http in VS Code
You can send requests directly from VS Code using the provided `api.http` file.
- Install the "REST Client" extension by Huachao Mao
- Open `api.http`
- Click "Send Request" above any request block

## Project scripts
- `pnpm dev`: run the server in development (ts-node-dev)
- `pnpm build`: compile TypeScript to `dist/`
- `pnpm start`: run the compiled app from `dist/`
- `pnpm test`: run the Jest test suite

## Tech stack
- Express
- TypeScript
- Prisma ORM with SQLite
- Jest + Supertest

## Notes
- CORS is configured to allow `http://localhost:5173` by default.
- Database files and Prisma schema are under `prisma/`.
