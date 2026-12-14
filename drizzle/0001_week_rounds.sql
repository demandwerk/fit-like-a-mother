ALTER TABLE "completions" ADD COLUMN "attempt" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "session_finishes" ADD COLUMN "attempt" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "symptom_logs" ADD COLUMN "attempt" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "completions" DROP CONSTRAINT "completions_week_session_exercise_id_pk";--> statement-breakpoint
ALTER TABLE "session_finishes" DROP CONSTRAINT "session_finishes_week_session_pk";--> statement-breakpoint
ALTER TABLE "completions" ADD CONSTRAINT "completions_week_attempt_session_exercise_id_pk" PRIMARY KEY("week","attempt","session","exercise_id");--> statement-breakpoint
ALTER TABLE "session_finishes" ADD CONSTRAINT "session_finishes_week_attempt_session_pk" PRIMARY KEY("week","attempt","session");
