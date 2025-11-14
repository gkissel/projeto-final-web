import { OpenAPIHono } from "@hono/zod-openapi";
import { env } from "@repo/env";
import { cors } from "hono/cors";
import { health } from "./http/health";
import { productsRoutes } from "./http/products/routes";
import { type AuthBindings, auth } from "./lib/auth/index";

type HonoAuth = {
  Variables: AuthBindings;
};

export const app = new OpenAPIHono<HonoAuth>();

// biome-ignore lint/security/noSecrets: OpenAPI Configuration
app.openAPIRegistry.registerComponent("securitySchemes", "Bearer", {
  type: "http",
  scheme: "bearer",
});

app.use("*", async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    c.set("user", null);
    c.set("session", null);
    await next();
    return;
  }

  c.set("user", session.user);
  c.set("session", session.session);
  await next();
});

app.use(
  "/api/auth/*",
  cors({
    origin: env.FRONT_END_URL,
    // biome-ignore lint/security/noSecrets: Header Name
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

app.route("/health", health);
app.route("/produtos", productsRoutes);
