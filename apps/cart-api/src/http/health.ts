import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";

export const health = new OpenAPIHono();

const healthResponseSchema = z.object({
  status: z.number().openapi({
    example: 200,
  }),
  timestamp: z.date(),
});

const healthRoute = createRoute({
  method: "get",
  path: "/",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: healthResponseSchema,
        },
      },
      description: "HealthCheck",
    },
  },
});

health.openapi(healthRoute, (c) => {
  return c.json(
    {
      status: 200,
      timestamp: new Date(),
    },
    200,
  );
});
