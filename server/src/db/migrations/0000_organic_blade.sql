CREATE TABLE "user_person" (
	"user_id" uuid NOT NULL,
	"person_id" uuid NOT NULL,
	"role" "person_role" NOT NULL,
	CONSTRAINT "user_person_person_id_user_id_role_pk" PRIMARY KEY("person_id","user_id","role")
);
--> statement-breakpoint
CREATE TABLE "user_film" (
	"user_id" uuid NOT NULL,
	"film_id" uuid NOT NULL,
	"film_role" "film_role" NOT NULL,
	CONSTRAINT "user_film_film_id_user_id_film_role_pk" PRIMARY KEY("film_id","user_id","film_role")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(20) NOT NULL,
	"surname" varchar(20) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password_hash" text NOT NULL,
	"logo_url" text,
	"country" "country" NOT NULL,
	"role" "user_role" DEFAULT 'user' NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email"),
	CONSTRAINT "user_name_min_length" CHECK (char_length("user"."name") >= 3),
	CONSTRAINT "user_surname_min_length" CHECK (char_length("user"."surname") >= 3)
);
--> statement-breakpoint
CREATE TABLE "film_person" (
	"film_id" uuid NOT NULL,
	"person_id" uuid NOT NULL,
	"role" "person_role" NOT NULL,
	CONSTRAINT "film_person_film_id_person_id_role_pk" PRIMARY KEY("film_id","person_id","role")
);
--> statement-breakpoint
CREATE TABLE "film" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar NOT NULL,
	"date" timestamp with time zone,
	"duration" integer NOT NULL,
	"post_url" text NOT NULL,
	"rating" numeric(3, 1) NOT NULL,
	"camera" "film_camera",
	"genre" "film_genre" NOT NULL,
	"country" "country" NOT NULL,
	CONSTRAINT "film_title_min_length" CHECK (char_length("film"."title") >= 3)
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"refresh_token" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "session_refresh_token_unique" UNIQUE("refresh_token")
);
--> statement-breakpoint
CREATE TABLE "person" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(20) NOT NULL,
	"surname" varchar(20) NOT NULL,
	"avatar" text,
	"birth_date" timestamp with time zone,
	"birth_place" varchar,
	"bio" varchar,
	"professions" varchar[],
	"rating" numeric(3, 1) NOT NULL,
	CONSTRAINT "person_name_min_length" CHECK (char_length("person"."name") >= 3),
	CONSTRAINT "person_surname_min_length" CHECK (char_length("person"."surname") >= 3)
);
--> statement-breakpoint
CREATE TABLE "collection_film" (
	"collection_id" uuid NOT NULL,
	"film_id" uuid NOT NULL,
	CONSTRAINT "collection_film_film_id_collection_id_pk" PRIMARY KEY("film_id","collection_id")
);
--> statement-breakpoint
CREATE TABLE "collection" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(30) NOT NULL,
	"user_id" uuid NOT NULL,
	CONSTRAINT "collection_title_min_length" CHECK (char_length("collection"."title") >= 3)
);
--> statement-breakpoint
ALTER TABLE "user_person" ADD CONSTRAINT "user_person_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user_person" ADD CONSTRAINT "user_person_person_id_person_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user_film" ADD CONSTRAINT "user_film_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user_film" ADD CONSTRAINT "user_film_film_id_film_id_fk" FOREIGN KEY ("film_id") REFERENCES "public"."film"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "film_person" ADD CONSTRAINT "film_person_film_id_film_id_fk" FOREIGN KEY ("film_id") REFERENCES "public"."film"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "film_person" ADD CONSTRAINT "film_person_person_id_person_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "collection_film" ADD CONSTRAINT "collection_film_collection_id_collection_id_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."collection"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "collection_film" ADD CONSTRAINT "collection_film_film_id_film_id_fk" FOREIGN KEY ("film_id") REFERENCES "public"."film"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "collection" ADD CONSTRAINT "collection_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;