# Teacher Ops

Teacher Ops is a lightweight internal management tool for Spanish teachers.

It helps track students, schedule lessons, manage lesson content, and generate AI-assisted class reports and activity plans.

## Features

- Student management
  - add new students
  - view student details and lesson history
- Lesson management
  - list scheduled lessons
  - create new lessons with topic, time, status, and notes
  - view and edit lesson details
- AI-assisted content generation
  - generate lesson reports and oral activity ideas with the Google Gemini model
- SQLite + Drizzle ORM database for local persistence

## Tech stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Drizzle ORM + better-sqlite3
- Google AI SDK (`@ai-sdk/google`) through `ai`
- TypeScript

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file if needed:

```bash
cp .env.example .env.local
```

If `.env.example` is not available, create `.env.local` with:

```env
DB_FILE_NAME=sqlite.db
```

3. Run the development server:

```bash
npm run dev
```

4. Open the app at:

```text
http://localhost:3000
```

## Useful scripts

- `npm run dev` — start the development server
- `npm run build` — build the production app
- `npm run start` — start the production server
- `npm run lint` — run ESLint
- `npm run db:push` — push schema changes with Drizzle

## Database

The project uses SQLite and Drizzle ORM.

- Schema files are defined in `db/schema.ts`
- Database connection is configured in `db/index.ts`
- Drizzle CLI configuration is in `drizzle.config.ts`

You can override the database file by setting `DB_FILE_NAME` in `.env.local`.

## Notes on AI features

This project uses Google Gemini via the `ai` package and `@ai-sdk/google`.

To use AI-assisted report and activity generation, ensure your environment is configured for Google AI access.

## Project structure

- `app/` — Next.js pages and UI
- `app/actions.ts` — server actions for student/lesson management and AI generation
- `db/` — Drizzle schema and database initialization
- `scripts/` — helper scripts for seeding or testing the database

## License

This project is provided under the terms of the existing repository license.
