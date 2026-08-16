# typing-game

Browser typing game — a fast, minimal WPM/accuracy typing test built with Vite and TypeScript.

## Tech stack

- [Vite](https://vite.dev/) for dev server and bundling
- TypeScript (strict mode)
- [Vitest](https://vitest.dev/) + jsdom for unit/DOM tests
- ESLint (flat config) for linting

## Requirements

- Node.js >= 20
- npm (uses `package-lock.json`)

## Getting started

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (port 5173). |
| `npm run build` | Type-check and build the production bundle to `dist/`. |
| `npm run preview` | Preview the production build (port 4173). |
| `npm run lint` | Lint with ESLint. |
| `npm run typecheck` | Type-check with `tsc --noEmit`. |
| `npm test` | Run the Vitest suite once. |
| `npm run test:watch` | Run Vitest in watch mode. |

## How to play

Type the highlighted words as fast and accurately as you can. Live WPM, accuracy,
and progress update as you type; press **New Test** to generate a fresh set of words.
