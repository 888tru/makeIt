# MAKEIT

> *A word given is a debt owed.*

A promise-keeping accountability app. Make a promise, name a witness, state what you forfeit if you fail — then keep it.

## What it does

- Record promises with a **witness** (Telegram handle) and a **stake** (what you lose if you break it)
- Track status: Active → Awaiting confirmation → Kept / Broken
- One-time or recurring promises
- Bilingual: English / Russian
- Persists state locally — works offline, no backend required yet

## Stack

- **Vite 5** + **React 18**
- No router, no CSS framework — state machine via `useReducer`, all styles inline
- Fonts: Archivo, JetBrains Mono (Google Fonts)

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
```

## Design

Brutalist Swiss — pure black & white, 1px borders, no border-radius. Status badges are the only colored elements (amber / green / red).

Designed as a mobile-first app in a 390×844 phone shell on desktop. On screens ≤430px it goes full-bleed.

## Project structure

See [`CLAUDE.md`](./CLAUDE.md) for full architecture docs, state shape, reducer actions, and design system rules.

## Status

Frontend complete. Backend (auth, Telegram notifications, witness confirmation flow) not yet implemented.
