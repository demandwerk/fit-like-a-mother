# Fit Like a Mother

Katie's pelvic floor routine: tick off exercises, use the guided timers, log symptoms, and follow week-by-week protocols. Mobile-first and installable to the home screen. It covers the pelvic floor work only.

**Stack:** Next.js (App Router) · TypeScript · Tailwind · Drizzle ORM · Neon Postgres · Vercel

---

## Add a new week

Protocols live in code, so a new week is one new file.

1. Copy `content/protocols/week-01.ts` to `content/protocols/week-02.ts`.
2. Edit it: set `week: 2`, change `focus`, and change the exercises in `sessions` and `offDaySet`.
   - Reuse exercises from `content/protocols/exercises.ts`, overriding the dose where needed:
     ```ts
     { ...longHolds, dose: "8–10 reps", timer: { ...longHolds.timer!, reps: 10 } }
     ```
   - For a brand-new exercise, give it a new, unique `id` and never change an id once it's in use, because ticks are stored against it.
   - `timer` options:
     - `breath`: paced breathing circle
     - `hold`: lift/relax reps, with an adjustable hold
     - `flicks`: a 1-second rhythm counter
     - `reps`: tap counter (add `perSide: true` for left/right)
3. Register it in `content/protocols/index.ts`:
   ```ts
   import week02 from "./week-02";
   export const protocols: Protocol[] = [week01, week02]...
   ```
4. Commit and push. Vercel deploys it automatically. The new week shows up on Today once all 3 sessions of the previous week are done.

No database change is needed to add a week.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and APP_PASSCODE
npm run db:migrate           # creates the tables
npm run dev                  # http://localhost:3000
```

`DATABASE_URL` can be any Postgres, local or a Neon dev branch. To use the production values, run `vercel env pull .env.local`. That points your local app at the real data, so be careful.

## Database

- Schema: `lib/schema.ts`
- Migrations: `drizzle/`
- After changing the schema: `npm run db:generate`, review the SQL in `drizzle/`, then `npm run db:migrate`.

The tables are:

| Table | Holds |
|---|---|
| `completions` | One row per ticked exercise: week, session, exercise id |
| `session_finishes` | One row each time "Done" is pressed for a session |
| `symptom_logs` | Each check-in: the four symptoms and any notes |
| `checklists` | The readiness ticks |

Session keys are `"1"`–`"3"` for training days and `"off-1"`–`"off-4"` for off days.

## Deploy (Vercel)

One-time setup:

1. Import the GitHub repo into Vercel: vercel.com → Add New → Project → `fit-like-a-mother` (framework: Next.js).
2. Add the database: Project → Storage → Create → **Neon** (Marketplace) → connect it to the project. This sets `DATABASE_URL` and `DATABASE_URL_UNPOOLED`.
3. Add the passcode: Project → Settings → Environment Variables → `APP_PASSCODE` (Production and Preview).
4. Create the tables once, from your machine:
   ```bash
   npm i -g vercel
   vercel link
   vercel env pull .env.local
   npm run db:migrate
   ```
5. Redeploy (Deployments → … → Redeploy) so the passcode takes effect.

After that, every push to `main` deploys to production.

**Using it:** open the URL on each phone, enter the passcode once, then Share → **Add to Home Screen** (iPhone) or ⋮ → **Install app** (Android).

## Notes

- Passcode auth lives in `proxy.ts`. The cookie holds a hash of the passcode and lasts about a year. Change `APP_PASSCODE` to sign out every device.
- No analytics, trackers or accounts.
- Sound and vibration toggles and the hold length are saved per device. Everything else syncs through the database, and the app refreshes when it comes back to the foreground.
- App icons are generated from `components/TigerEmblem.tsx` with `npm run icons`.
