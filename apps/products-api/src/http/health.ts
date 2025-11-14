import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { db } from "../lib/db";

export const health = new OpenAPIHono();

const healthResponseSchema = z.object({
  statusCode: z.number().openapi({
    example: 200,
  }),
  timestamp: z.date(),
});

const errorSchema = z.object({
  message: z.string(),
  statusCode: z.number().int(),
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
      description: "Get the health status",
    },
    400: {
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
      description: "Error",
    },
  },
});

health.openapi(healthRoute, async (c) => {
  const dbConnection = await db.execute("select 1");

  console.log(dbConnection);

  return c.json(
    {
      statusCode: 200,
      timestamp: new Date(),
    },
    200,
  );
});
