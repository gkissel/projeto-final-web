import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import type { AuthBindings } from "../../lib/auth/index";
import {
  createProduct,
  deleteProductById,
  getProductById,
  listProducts,
} from "../../lib/db/repositories/products-repository";
import { tryCatch } from "../../lib/utils/try-catch";
import { assertAdmin } from "../utils/auth";

const productSchema = z
  .object({
    id: z.uuid(),
    slug: z.string().openapi({ example: "tenis-super-confortavel" }),
    title: z.string(),
    description: z.string(),
    price: z.number().openapi({ example: 299.9 }),
    stock: z.number().int().nonnegative(),
    category: z.string(),
    imageUrl: z.url(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .openapi("Product");

const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(10),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});

const listQuerySchema = z.object({
  busca: z.string().min(1).optional().openapi({ example: "Tênis" }),
  categoria: z.string().min(1).optional().openapi({ example: "Calçados" }),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

const errorSchema = z.object({
  message: z.string(),
  statusCode: z.number().int(),
});

const authErrorSchema = errorSchema.extend({
  statusCode: z.union([z.literal(401), z.literal(403)]),
});

const formatError = (status: number, message: string) => ({
  statusCode: status,
  message,
});

const BAD_REQUEST_DESCRIPTION = "Parâmetros inválidos";
const INTERNAL_ERROR_DESCRIPTION = "Erro interno do servidor";

const createProductSchema = z.object({
  title: z.string().min(3).max(255),
  description: z.string().min(10),
  price: z.number().positive(),
  stock: z.number().int().min(0).default(0),
  category: z.string().min(3),
  imageUrl: z.url(),
});

type AppBindings = { Variables: AuthBindings };

export const productsRoutes = new OpenAPIHono<AppBindings>();

const listProductsRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["Produtos"],
  summary: "Lista produtos com filtro e paginação",
  request: {
    query: listQuerySchema,
  },
  responses: {
    200: {
      description: "Lista de produtos",
      content: {
        "application/json": {
          schema: z.object({
            items: z.array(productSchema),
            meta: paginationSchema,
          }),
        },
      },
    },
    400: {
      description: BAD_REQUEST_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: INTERNAL_ERROR_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

productsRoutes.openapi(listProductsRoute, async (c) => {
  const { busca, categoria, page, limit } = c.req.valid("query");

  const [error, result] = await tryCatch(
    listProducts({
      search: busca ?? undefined,
      category: categoria ?? undefined,
      page,
      limit,
    }),
  );

  if (error || !result) {
    console.error(error ?? new Error("Falha ao listar produtos"));
    return c.json(formatError(500, INTERNAL_ERROR_DESCRIPTION), 500);
  }

  return c.json(result, 200);
});

const getProductRoute = createRoute({
  method: "get",
  path: "/{id}",
  tags: ["Produtos"],
  summary: "Detalhe de um produto",
  request: {
    params: z.object({
      id: z.uuid(),
    }),
  },
  responses: {
    200: {
      description: "Produto encontrado",
      content: {
        "application/json": {
          schema: productSchema,
        },
      },
    },
    400: {
      description: BAD_REQUEST_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    404: {
      description: "Produto não encontrado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: INTERNAL_ERROR_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

productsRoutes.openapi(getProductRoute, async (c) => {
  const { id } = c.req.valid("param");

  const [error, product] = await tryCatch(getProductById(id));

  if (error) {
    console.error(error);
    return c.json(formatError(500, INTERNAL_ERROR_DESCRIPTION), 500);
  }

  if (!product) {
    return c.json(formatError(404, "Produto não encontrado"), 404);
  }

  return c.json(product, 200);
});

const createProductRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["Produtos"],
  summary: "Cria um novo produto (rota autenticada)",
  security: [{ Bearer: [] }],
  request: {
    body: {
      content: {
        "application/json": {
          schema: createProductSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "Produto criado",
      content: {
        "application/json": {
          schema: productSchema,
        },
      },
    },
    400: {
      description: BAD_REQUEST_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    401: {
      description: "Não autenticado",
      content: {
        "application/json": {
          schema: authErrorSchema,
        },
      },
    },
    403: {
      description: "Sem permissão",
      content: {
        "application/json": {
          schema: authErrorSchema,
        },
      },
    },
    500: {
      description: INTERNAL_ERROR_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

productsRoutes.openapi(createProductRoute, async (c) => {
  assertAdmin(c);
  const body = c.req.valid("json");

  const [error, product] = await tryCatch(createProduct(body));

  if (error || !product) {
    console.error(error ?? new Error("Falha ao criar produto"));
    return c.json(formatError(500, INTERNAL_ERROR_DESCRIPTION), 500);
  }

  return c.json(product, 201);
});

const deleteProductRoute = createRoute({
  method: "delete",
  path: "/{id}",
  tags: ["Produtos"],
  summary: "Remove um produto (rota autenticada)",
  security: [{ Bearer: [] }],
  request: {
    params: z.object({ id: z.uuid() }),
  },
  responses: {
    204: { description: "Produto excluído" },
    400: {
      description: BAD_REQUEST_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    401: {
      description: "Não autenticado",
      content: {
        "application/json": {
          schema: authErrorSchema,
        },
      },
    },
    403: {
      description: "Sem permissão",
      content: {
        "application/json": {
          schema: authErrorSchema,
        },
      },
    },
    404: {
      description: "Produto não encontrado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: INTERNAL_ERROR_DESCRIPTION,
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

productsRoutes.openapi(deleteProductRoute, async (c) => {
  assertAdmin(c);
  const { id } = c.req.valid("param");

  const [error, removed] = await tryCatch(deleteProductById(id));

  if (error) {
    console.error(error);
    return c.json(formatError(500, INTERNAL_ERROR_DESCRIPTION), 500);
  }

  if (!removed) {
    return c.json(formatError(404, "Produto não encontrado"), 404);
  }

  return c.body(null, 204);
});
