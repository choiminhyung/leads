# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run lint       # Run ESLint
npm run start      # Start production server

npx drizzle-kit push      # Push schema changes directly to DB (no migration files)
npx drizzle-kit generate  # Generate migration SQL files
npx drizzle-kit migrate   # Apply pending migrations
npx drizzle-kit studio    # Open Drizzle Studio (DB GUI)
```

Environment variable required: `DATABASE_URL` in `.env.local` (PostgreSQL connection string, Supabase).

## Architecture

Single-page lead capture form. No routing beyond the root page.

**Data flow**: `src/app/page.tsx` (Client Component, `useActionState`) → `src/app/actions.ts` (Server Action, `'use server'`) → `src/db/index.ts` (Drizzle client) → PostgreSQL (Supabase)

**Key files**:
- [src/app/page.tsx](src/app/page.tsx) — The only page; a `"use client"` form component wired to a Server Action via `useActionState`
- [src/app/actions.ts](src/app/actions.ts) — `submitLead` Server Action: validates nothing beyond HTML required attributes, inserts into `leads` table
- [src/db/schema.ts](src/db/schema.ts) — `leads` table: `id`, `name`, `email`, `phone`, `createdAt`
- [src/db/index.ts](src/db/index.ts) — Drizzle + `postgres` client; SSL required; initialized once at module level
- [drizzle.config.ts](drizzle.config.ts) — Points to `src/db/schema.ts`, outputs migrations to `./drizzle/`, dialect `postgresql`

**Stack**: Next.js 16, React 19, Tailwind CSS v4 (PostCSS plugin), Drizzle ORM 0.45, TypeScript 5.

Tailwind v4 has no `tailwind.config.js` — configuration is done via `@theme` in CSS or PostCSS config. Do not create a `tailwind.config.js`.
