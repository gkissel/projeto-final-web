import { writeFileSync } from "node:fs";
import { serve } from "@hono/node-server";
import { env } from "@repo/env";
import { app } from "./index.js";

serve(
  {
    fetch: app.fetch,
    port: env.PRODUCTS_PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);

const openAPISchema = app.getOpenAPI31Document(
  {
    openapi: "3.1.0",
    info: { title: "Projeto Web Sacola", version: "1" },
  },
  {
    unionPreferredType: "oneOf",
  },
);

writeFileSync("swagger.json", JSON.stringify(openAPISchema));

process.exit(0);
