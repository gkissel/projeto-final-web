/** biome-ignore-all lint/security/noSecrets: Local Enviroment */
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  client: {},
  server: {
    BETTER_AUTH_SECRET: z.string().default("jBzRSAV5yWv8fwELOE7vD2ZOEHgfny80"),

    PRODUCTS_DATABASE_URL: z
      .url()
      .default("postgresql://postgres:docker@localhost:5440/nest-clean"),

    PRODUCTS_PORT: z.coerce.number().default(3333),

    CART_DATABASE_URL: z
      .url()
      .default("postgresql://postgres:docker@localhost:5441/nest-clean"),

    CART_PORT: z.coerce.number().default(3334),
    PRODUCTS_API_URL: z.url().default("http://localhost:3333/"),

    CART_API_URL: z.url().default("http://localhost:3334/"),
    AUTH_API_URL: z.url().default("http://localhost:3333/api/auth/"),
  },

  shared: {
    NEXT_PUBLIC_PRODUCTS_API_URL: z.url().default("http://localhost:3333/"),
    NEXT_PUBLIC_CART_API_URL: z.url().default("http://localhost:3333/"),

    FRONT_END_URL: z.url().default("http://localhost:3000"),
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    CART_DATABASE_URL: process.env.CART_DATABASE_URL,
    CART_PORT: process.env.CART_PORT,
    FRONT_END_URL: process.env.FRONT_END_URL,
    NEXT_PUBLIC_CART_API_URL: process.env.NEXT_PUBLIC_CART_API_URL,
    NEXT_PUBLIC_PRODUCTS_API_URL: process.env.NEXT_PUBLIC_PRODUCTS_API_URL,
    PRODUCTS_PORT: process.env.PRODUCT_PORT,
    PRODUCTS_DATABASE_URL: process.env.PRODUCTS_DATABASE_URL,
    CART_API_URL: process.env.CART_API_URL,
    PRODUCTS_API_URL: process.env.PRODUCTS_API_URL,
    AUTH_API_URL: process.env.AUTH_API_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  },
});
