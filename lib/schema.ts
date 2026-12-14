import {
  boolean,
  date,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  primaryKey,
} from "drizzle-orm/pg-core";

/** One row per ticked exercise. Unticking deletes the row. */
export const completions = pgTable(
  "completions",
  {
    week: integer("week").notNull(),
    /** Round of this week: 1, then 2, 3… when a week is repeated. */
    attempt: integer("attempt").notNull().default(1),
    /** "1" | "2" | "3" | "off-1" … "off-4" */
    session: text("session").notNull(),
    exerciseId: text("exercise_id").notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.week, t.attempt, t.session, t.exerciseId] })],
);

/** Set when she presses "Done" on a session (or an off-day set). */
export const sessionFinishes = pgTable(
  "session_finishes",
  {
    week: integer("week").notNull(),
    attempt: integer("attempt").notNull().default(1),
    session: text("session").notNull(),
    finishedAt: timestamp("finished_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.week, t.attempt, t.session] })],
);

export const symptomLogs = pgTable("symptom_logs", {
  id: serial("id").primaryKey(),
  /** Her local calendar date. */
  date: date("date").notNull(),
  week: integer("week").notNull(),
  attempt: integer("attempt").notNull().default(1),
  session: text("session").notNull(),
  leaking: boolean("leaking").notNull().default(false),
  heaviness: boolean("heaviness").notNull().default(false),
  doming: boolean("doming").notNull().default(false),
  pain: boolean("pain").notNull().default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** One-off ticks: the readiness tests, plus "advance:<week>:<round>" when she moves on despite symptoms. */
export const checklists = pgTable("checklists", {
  key: text("key").primaryKey(),
  checked: boolean("checked").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SymptomLog = typeof symptomLogs.$inferSelect;
