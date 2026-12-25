ALTER TABLE "user_code" ALTER COLUMN "attempts" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "verifited_at" timestamp with time zone;