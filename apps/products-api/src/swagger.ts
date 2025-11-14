import { writeFileSync } from "node:fs";
import { serve } from "@hono/node-server";
import { env } from "@repo/env";
import { app } from "./index.js";
import { auth } from "./lib/auth/index.js";

serve(
  {
    fetch: app.fetch,
    port: env.PRODUCTS_PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);

const authOpenAPISchema = await auth.api.generateOpenAPISchema();

const openAPISchema = app.getOpenAPI31Document(
  {
    openapi: "3.1.0",
    info: { title: "Projeto Web Produtos", version: "1" },
  },
  {
    unionPreferredType: "oneOf",
  },
);

writeFileSync("swagger-auth.json", JSON.stringify(authOpenAPISchema));
writeFileSync("swagger.json", JSON.stringify(openAPISchema));

process.exit(0);
