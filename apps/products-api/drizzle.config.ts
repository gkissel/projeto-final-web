import { env } from "@repo/env";
import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: [
    "./src/lib/db/schemas/auth-schema.ts",
    "./src/lib/db/schemas/db-schema.ts",
  ],
  dialect: "postgresql",
  dbCredentials: {
    url: env.PRODUCTS_DATABASE_URL,
  },
});
