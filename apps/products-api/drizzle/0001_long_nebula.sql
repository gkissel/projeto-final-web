CREATE TABLE "products" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" varchar(2048) NOT NULL,
	"price" numeric(10, 2) NOT NULL,
	"stock" integer DEFAULT 0 NOT NULL,
	"category" varchar(120) NOT NULL,
	"image_url" varchar(1024) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "products_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "products_search_idx" ON "products" USING bm25 ("id","title","description","category") WITH (key_field=id,text_fields='{"title_text":{"tokenizer":{"type":"default","lowercase":true},"column":"title"},"title_autocomplete":{"tokenizer":{"type":"ngram","min_gram":2,"max_gram":5,"prefix_only":true},"column":"title"},"description_text":{"tokenizer":{"type":"default","lowercase":true},"column":"description"},"category_text":{"tokenizer":{"type":"default","lowercase":true},"column":"category"}}');