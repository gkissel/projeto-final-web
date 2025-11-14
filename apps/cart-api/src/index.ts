import { OpenAPIHono } from "@hono/zod-openapi";
import { cartRoutes } from "./http/cart/routes.js";
import { health } from "./http/health.js";
import { authenticate } from "./http/middlewares/auth.js";
import type { AppBindings } from "./types/bindings.js";

export const app = new OpenAPIHono<AppBindings>();

// biome-ignore lint/security/noSecrets: OpenAPI Configuration
app.openAPIRegistry.registerComponent("securitySchemes", "Bearer", {
  type: "http",
  scheme: "bearer",
});

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.route("/health", health);
app.use("/sacola/*", authenticate);
app.route("/sacola", cartRoutes);
