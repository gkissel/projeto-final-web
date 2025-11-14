import {
  index,
  integer,
  numeric,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const products = pgTable(
  "products",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    title: varchar("title", { length: 255 }).notNull(),
    description: varchar("description", { length: 2048 }).notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    stock: integer("stock").notNull().default(0),
    category: varchar("category", { length: 120 }).notNull(),
    imageUrl: varchar("image_url", { length: 1024 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => {
    const searchFields = {
      title_text: {
        tokenizer: { type: "default", lowercase: true },
        column: "title",
      },
      title_autocomplete: {
        tokenizer: {
          type: "ngram",
          min_gram: 2,
          max_gram: 5,
          prefix_only: true,
        },
        column: "title",
      },
      description_text: {
        tokenizer: { type: "default", lowercase: true },
        column: "description",
      },
      category_text: {
        tokenizer: { type: "default", lowercase: true },
        column: "category",
      },
    };

    return [
      index("products_search_idx")
        .using("bm25", table.id, table.title, table.description, table.category)
        .with({
          key_field: "id",
          text_fields: `'${JSON.stringify(searchFields)}'`,
        }),
    ];
  },
);

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
