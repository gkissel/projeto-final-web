import { serve } from "@hono/node-server";
import { env } from "@repo/env";
import { Scalar } from "@scalar/hono-api-reference";
import { app } from "./index.js";

app.doc31("/docs", {
  openapi: "3.1.0",
  info: { title: "Projeto Web Produtos", version: "1" },
});

app.get("/scalar", Scalar({ url: "/doc" }));

const server = serve(
  {
    fetch: app.fetch,
    port: env.PRODUCTS_PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);

// graceful shutdown
process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
