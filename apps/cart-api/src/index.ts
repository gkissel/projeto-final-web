import { OpenAPIHono } from "@hono/zod-openapi";
import { health } from "./http/health.js";

export const app = new OpenAPIHono();

// biome-ignore lint/security/noSecrets: OpenAPI Configuration
app.openAPIRegistry.registerComponent("securitySchemes", "Bearer", {
  type: "http",
  scheme: "bearer",
});

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.route("/health", health);
