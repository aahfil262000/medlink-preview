# Medlink GCC

A confidential, human-reviewed bridge between GCC-based doctors and the hospitals and clinics that are hiring them.

## Stack

- Next.js 16 (App Router, Server Components, Turbopack)
- TypeScript, Tailwind CSS v4
- Supabase (Postgres + Auth + Storage + RLS)
- Resend for transactional email
- Bun as the package manager
- Deployed on Vercel

## Local development

```bash
bun install
cp .env.local.example .env.local   # fill in real values
bun dev                            # http://localhost:3000
```

## Project structure

```
app/                    Next.js App Router
  api/                  Public-form submission routes (Phase 3)
  admin/                Owner-only dashboard (Phase 4+)
components/             UI building blocks (Phase 2+)
lib/
  supabase/             Browser, server, and service-role clients
  email.ts              Resend wrapper
  validators.ts         Zod schemas for public forms
  types.ts              Shared TS types
supabase/migrations/    SQL migrations (Phase 3+)
```

## Status

Phase 1 of 6 — foundation only. Public landing, forms, admin, and deploy come in later phases.
