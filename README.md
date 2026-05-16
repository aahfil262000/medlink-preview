# Medlink GCC

A confidential, human-reviewed bridge between GCC-based doctors and the hospitals and clinics that are hiring them.

## Stack

- Next.js 16 (App Router, Server Components, Turbopack)
- TypeScript · Tailwind CSS v4
- Supabase (Postgres + Auth + Storage + RLS)
- Resend for transactional email
- Bun (package manager + runtime)
- Deployed on Vercel

## Local development

```bash
bun install
cp .env.local.example .env.local   # fill in real values (see below)
bun dev                            # http://localhost:3000
```

The landing renders against `lib/mockRoles.ts` until Supabase env vars are present; once they are, it queries the database directly.

## Environment variables

| Variable | Where to get it |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API (server-only) |
| `RESEND_API_KEY` | resend.com → API Keys |
| `RESEND_FROM_EMAIL` | e.g. `Medlink GCC <onboarding@resend.dev>` until a domain is verified |
| `ADMIN_NOTIFICATION_EMAIL` | The inbox new-submission emails go to |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` in dev, the prod URL in production |

## Project structure

```
app/
  page.tsx                      Public landing
  api/
    doctor-submit/route.ts      POST: validate + insert + notify
    hospital-submit/route.ts    POST: validate + insert + notify
    roles/route.ts              GET: live roles (mock fallback)
  admin/
    login/                      Magic-link sign in (outside auth layout)
    (authed)/                   Auth-required route group
      layout.tsx                AdminNav + user check
      page.tsx                  Dashboard
      doctors/                  List + [id] detail
      hospitals/                List + [id] detail
      roles/                    List + new + [id] edit
      matches/                  Doctors with matched_role_id set
  auth/callback/route.ts        Magic-link exchange
components/
  landing/                      Public landing sections + modals
  admin/                        AdminNav + StatCard + DataTable + StatusBadge + RoleFields
  ui/                           Button, Input, Select, Textarea
lib/
  supabase/{client,server,admin}.ts
  admin/actions.ts              Server actions for admin mutations
  email.ts                      Resend wrapper
  validators.ts                 Zod schemas for public forms
  types.ts                      Shared TS types
  mockRoles.ts                  Dev fallback when Supabase is unset
supabase/migrations/0001_initial_schema.sql
middleware.ts                   Protects /admin/* and refreshes the Supabase session
```

## Provisioning checklist

### 1. Supabase project

1. supabase.com → New project. Pick a region close to the GCC (Bahrain or Mumbai).
2. Project Settings → API → copy URL + anon key + service-role key into `.env.local`.
3. SQL Editor → New query → paste `supabase/migrations/0001_initial_schema.sql` → Run. Seeds 6 sample roles.
4. Auth → Configuration → Site URL = your final domain (e.g. `https://medlinkgcc.com`). Add `http://localhost:3000` to Redirect URLs for local development.
5. Auth → Users → Invite an admin user with the email you want to sign in with. Magic-link sign-in works for any user that exists.

### 2. Resend

1. resend.com → API Keys → Create → paste into `.env.local` as `RESEND_API_KEY`.
2. Day-one sender: `Medlink GCC <onboarding@resend.dev>` works without DNS.
3. When ready, Domains → Add `medlinkgcc.com`, follow DNS instructions, swap `RESEND_FROM_EMAIL`.

### 3. Smoke test locally

```bash
bun dev
```

- Open `http://localhost:3000`, submit the doctor form, confirm a row in Supabase `doctors` and an email in `ADMIN_NOTIFICATION_EMAIL`.
- Same for the hospital form.
- Open `http://localhost:3000/admin/login`, enter the admin email, click the magic link, verify you land in `/admin`.
- Edit a role's status to `live`, refresh the landing within ~60s, confirm it appears.

## Phase 6 — deploy to Vercel

1. **Push** main is the deploy branch (`git push origin main`).
2. **Vercel** → New Project → import `github.com/aahfil262000/medlink`. Framework is auto-detected as Next.js.
3. **Environment variables**: paste every key from `.env.local` into Project Settings → Environment Variables. Mark `NEXT_PUBLIC_*` as exposed to the browser; everything else stays server-only.
4. **Build & deploy**. Should take ~1 minute.
5. **Custom domain**: Project Settings → Domains → add `medlinkgcc.com` and `www.medlinkgcc.com`. Update DNS per Vercel's instructions.
6. **Update Supabase redirect URLs**: Auth → Configuration → Site URL = `https://medlinkgcc.com`, Redirect URLs = `https://medlinkgcc.com/auth/callback` (and keep localhost for dev).
7. **Re-verify the smoke test on production**: submit a doctor form, check Supabase + Resend, sign in to `/admin`.

## Owner manual checklist (post-launch)

Adapted from spec §11.

- [ ] All 6 seeded roles render on the live landing.
- [ ] Test doctor form → Supabase row + Resend email arrive.
- [ ] Test hospital form → same.
- [ ] Admin sign-in via magic link works on prod domain.
- [ ] Editing a doctor's status persists across refresh.
- [ ] Adding a new role and setting it `live` shows on the landing within ~60s.
- [ ] Mobile responsiveness verified on iPhone.
- [ ] Custom domain live and HTTPS.
- [ ] Resend sending from `@medlinkgcc.com` (or temporarily `onboarding@resend.dev`).
- [ ] Instagram bio + stories pointed at the domain.

## Notes

- **The `middleware.ts` deprecation warning** at build time is from Next 16 nudging us toward the new `proxy.ts` convention. Functionally identical; will rename when convenient.
- **Tailwind v4** keeps the theme in `app/globals.css` via the `@theme` directive — no `tailwind.config.ts` needed.
- **Public form submissions** go through `/api/{doctor,hospital}-submit` route handlers (not server actions). Rate-limiting and bot-detection plug in here later.
- **Admin mutations** are server actions in `lib/admin/actions.ts`; each one calls `revalidatePath('/')` (and any affected admin path) so the landing reflects edits within the route's `revalidate` window.
