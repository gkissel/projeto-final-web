import { env } from "@repo/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: env.CART_DATABASE_URL,
});

export const db = drizzle(pool);
export type CartDb = typeof db;
