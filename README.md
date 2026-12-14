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
     - `timed`: count-down holds, e.g. a side plank: `{ kind: "timed", sets: 2, seconds: 20, perSide: true, restSec: 10 }`
3. Register it in `content/protocols/index.ts`:
   ```ts
   import week02 from "./week-02";
   export const protocols: Protocol[] = [week01, week02]...
   ```
4. Commit and push. Vercel deploys it automatically.

## How weeks unlock

A week is done once its 3 training sessions are finished. If any check-in in that week ticked a symptom, the same week repeats by default as "Round 2" (then Round 3, and so on), with fresh checkboxes each time. Today shows a "Repeat this week" card with a "Move on anyway" option. A symptom-free week unlocks the next one. Off-day check-ins count too.

Rounds are stored as `attempt` on every row. "Move on anyway" is saved in `checklists` as `advance:<week>:<round>`. The logic is in `computePlan()` in `lib/progress.ts`.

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
- After changing the schema: `npm run db:generate` and review the SQL in `drizzle/`. Drizzle can put statements in the wrong order (for example, adding a primary key before its column), so check it before running.
- Production tables were created by pasting each file from `drizzle/` into the Neon SQL Editor, in order (`0000`, then `0001`, and so on). Keep doing it that way, and run the SQL **before** pushing code that needs it.

The tables are:

| Table | Holds |
|---|---|
| `completions` | One row per ticked exercise: week, round, session, exercise id |
| `session_finishes` | One row each time "Done" is pressed for a session in a round |
| `symptom_logs` | Each check-in: the four symptoms and any notes |
| `checklists` | The readiness ticks, plus "move on anyway" choices |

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
