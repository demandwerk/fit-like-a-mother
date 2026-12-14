CREATE TABLE "checklists" (
	"key" text PRIMARY KEY NOT NULL,
	"checked" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "completions" (
	"week" integer NOT NULL,
	"session" text NOT NULL,
	"exercise_id" text NOT NULL,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "completions_week_session_exercise_id_pk" PRIMARY KEY("week","session","exercise_id")
);
--> statement-breakpoint
CREATE TABLE "session_finishes" (
	"week" integer NOT NULL,
	"session" text NOT NULL,
	"finished_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "session_finishes_week_session_pk" PRIMARY KEY("week","session")
);
--> statement-breakpoint
CREATE TABLE "symptom_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"date" date NOT NULL,
	"week" integer NOT NULL,
	"session" text NOT NULL,
	"leaking" boolean DEFAULT false NOT NULL,
	"heaviness" boolean DEFAULT false NOT NULL,
	"doming" boolean DEFAULT false NOT NULL,
	"pain" boolean DEFAULT false NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
