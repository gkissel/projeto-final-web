import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import type { AuthBindings } from "../../lib/auth/index";
import {
  createProduct,
  deleteProductById,
  getProductById,
  listProducts,
} from "../../lib/db/repositories/products-repository";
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
  },
});

productsRoutes.openapi(listProductsRoute, async (c) => {
  const { busca, categoria, page, limit } = c.req.valid("query");

  const result = await listProducts({
    search: busca ?? undefined,
    category: categoria ?? undefined,
    page,
    limit,
  });

  return c.json(result);
});

const getProductRoute = createRoute({
  method: "get",
  path: "/:id",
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
    404: {
      description: "Produto não encontrado",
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
  const product = await getProductById(id);

  if (!product) {
    return c.json({ message: "Produto não encontrado", statusCode: 404 }, 404);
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
    401: { description: "Não autenticado" },
    403: { description: "Sem permissão" },
  },
});

productsRoutes.openapi(createProductRoute, async (c) => {
  assertAdmin(c);
  const body = c.req.valid("json");

  const product = await createProduct(body);

  return c.json(product, 201);
});

const deleteProductRoute = createRoute({
  method: "delete",
  path: "/:id",
  tags: ["Produtos"],
  summary: "Remove um produto (rota autenticada)",
  security: [{ Bearer: [] }],
  request: {
    params: z.object({ id: z.uuid() }),
  },
  responses: {
    204: { description: "Produto excluído" },
    401: { description: "Não autenticado" },
    403: { description: "Sem permissão" },
    404: {
      description: "Produto não encontrado",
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

  const removed = await deleteProductById(id);

  if (!removed) {
    return c.json({ message: "Produto não encontrado", statusCode: 404 }, 404);
  }

  return c.body(null, 204);
});
