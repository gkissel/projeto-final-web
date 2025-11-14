// Make sure to install the 'pg' package
import { env } from "@repo/env";
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle(env.PRODUCTS_API_URL);
