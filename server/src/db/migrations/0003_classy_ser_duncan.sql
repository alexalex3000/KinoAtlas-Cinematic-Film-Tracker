ALTER TABLE "user" RENAME COLUMN "verifited_at" TO "email_verified_at";--> statement-breakpoint
ALTER TABLE "user_code" DROP CONSTRAINT "user_code_user_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "user_code" ADD CONSTRAINT "user_code_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;