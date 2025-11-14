import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { getProdutosId } from "../../gen/products/index.js";
import type { Product } from "../../gen/products/types/Product.js";
import {
  clearUserCart,
  listCartItems,
  removeCartItem,
  removeItemsByProduct,
  updateCartItemQuantity,
  upsertCartItem,
} from "../../lib/db/repositories/cart-repository.js";
import type { CartItem } from "../../lib/db/schemas/db-schema.js";
import { tryCatch } from "../../lib/utils/try-catch.js";
import type { AppBindings } from "../../types/bindings.js";
import {
  cartItemInputSchema,
  cartItemSchema,
  cartSchema,
  updateCartItemSchema,
} from "./schemas.js";

const errorSchema = z.object({
  message: z.string(),
  statusCode: z.number().int().optional(),
});

type RawUser = NonNullable<AppBindings["Variables"]["user"]>;
type AuthenticatedUser = RawUser & { id: string };

const ensureUser = (c: Context<AppBindings>): AuthenticatedUser => {
  const user = c.get("user");
  if (!user || !user.id) {
    throw new HTTPException(401, {
      message: "Você precisa estar autenticado.",
    });
  }
  return user as AuthenticatedUser;
};

type CartItemResponse = {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  product: Product;
};

type CartSummary = {
  totalItems: number;
  totalQuantity: number;
  totalAmount: number;
};

type CartResponse = {
  items: CartItemResponse[];
  summary: CartSummary;
};

const toNumber = (value: string | number) =>
  typeof value === "number" ? value : Number(value);

const buildCartItemResponse = (
  item: CartItem,
  product: Product,
): CartItemResponse => {
  const unitPrice = toNumber(item.unitPrice);
  const subtotal = Number((unitPrice * item.quantity).toFixed(2));

  return {
    id: item.id,
    productId: item.productId,
    quantity: item.quantity,
    unitPrice,
    subtotal,
    product,
  };
};

const fetchProduct = async (productId: string, accessToken?: string) => {
  const [error, product] = await getProdutosId(productId, {
    accessToken,
  });

  if (error || !product) {
    const status = (error as { statusCode?: number })?.statusCode ?? 404;
    throw new HTTPException(status as 400 | 404 | 500, {
      message:
        (error as { message?: string })?.message ??
        "Não foi possível recuperar o produto informado.",
    });
  }

  return product;
};

async function getCart(
  userId: string,
  accessToken?: string,
): Promise<CartResponse> {
  const items = await listCartItems(userId);

  if (items.length === 0) {
    return {
      items: [],
      summary: { totalItems: 0, totalQuantity: 0, totalAmount: 0 },
    };
  }

  const productMap = new Map<string, Product>();
  await Promise.all(
    Array.from(new Set(items.map((item) => item.productId))).map(
      async (productId) => {
        const [error, product] = await getProdutosId(productId, {
          accessToken,
        });

        if (error || !product) {
          await removeItemsByProduct({ userId, productId });
          return;
        }

        productMap.set(productId, product);
      },
    ),
  );

  const responseItems = items
    .map((item) => {
      const product = productMap.get(item.productId);
      return product ? buildCartItemResponse(item, product) : null;
    })
    .filter((item): item is CartItemResponse => item !== null);

  const summary = responseItems.reduce<CartSummary>(
    (acc, item) => {
      acc.totalItems += 1;
      acc.totalQuantity += item.quantity;
      acc.totalAmount = Number((acc.totalAmount + item.subtotal).toFixed(2));
      return acc;
    },
    { totalItems: 0, totalQuantity: 0, totalAmount: 0 },
  );

  return { items: responseItems, summary };
}

async function addItemToCart({
  userId,
  productId,
  quantity,
  accessToken,
}: {
  userId: string;
  productId: string;
  quantity: number;
  accessToken?: string;
}): Promise<CartItemResponse> {
  const product = await fetchProduct(productId, accessToken);

  const item = await upsertCartItem({
    userId,
    productId,
    quantity,
    unitPrice: product.price,
  });

  if (!item) {
    throw new HTTPException(500, {
      message: "Não foi possível adicionar o produto na sacola.",
    });
  }

  return buildCartItemResponse(item, product);
}

async function updateCartItem({
  userId,
  itemId,
  quantity,
}: {
  userId: string;
  itemId: string;
  quantity: number;
}): Promise<CartItemResponse> {
  const updated = await updateCartItemQuantity({ userId, itemId, quantity });

  if (!updated) {
    throw new HTTPException(404, {
      message: "Item não encontrado na sacola.",
    });
  }

  const product = await fetchProduct(updated.productId);

  return buildCartItemResponse(updated, product);
}

async function deleteCartItem({
  userId,
  itemId,
}: {
  userId: string;
  itemId: string;
}) {
  const removed = await removeCartItem({ userId, itemId });

  if (!removed) {
    throw new HTTPException(404, {
      message: "Item não encontrado na sacola.",
    });
  }
}

async function emptyCart(userId: string) {
  await clearUserCart(userId);
}

export const cartRoutes = new OpenAPIHono<AppBindings>();

const listCartRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["Sacola"],
  summary: "Retorna os itens da sacola do usuário",
  responses: {
    200: {
      description: "Sacola atual",
      content: {
        "application/json": {
          schema: cartSchema,
        },
      },
    },
    401: {
      description: "Não autenticado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: "Erro interno",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

cartRoutes.openapi(listCartRoute, async (c) => {
  const user = ensureUser(c);
  const accessToken = c.get("accessToken") ?? undefined;

  const [error, cart] = await tryCatch(getCart(user.id, accessToken));

  if (error || !cart) {
    console.error(error);
    throw new HTTPException(500, {
      message: "Não foi possível recuperar a sacola.",
    });
  }

  return c.json(cart, 200);
});

const addCartItemRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["Sacola"],
  summary: "Adiciona um item na sacola",
  request: {
    body: {
      content: {
        "application/json": {
          schema: cartItemInputSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "Item adicionado",
      content: {
        "application/json": {
          schema: cartItemSchema,
        },
      },
    },
    400: {
      description: "Parâmetros inválidos",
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
          schema: errorSchema,
        },
      },
    },
    500: {
      description: "Erro interno",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

cartRoutes.openapi(addCartItemRoute, async (c) => {
  const user = ensureUser(c);
  const accessToken = c.get("accessToken") ?? undefined;
  const body = c.req.valid("json");

  const [error, item] = await tryCatch(
    addItemToCart({
      userId: user.id,
      productId: body.productId,
      quantity: body.quantity,
      accessToken,
    }),
  );

  if (error || !item) {
    console.error(error);
    throw new HTTPException(500, {
      message: "Não foi possível adicionar o item na sacola.",
    });
  }

  return c.json(item, 201);
});

const updateCartItemRoute = createRoute({
  method: "patch",
  path: "/{itemId}",
  tags: ["Sacola"],
  summary: "Atualiza a quantidade de um item",
  request: {
    params: z.object({
      itemId: z.string().uuid(),
    }),
    body: {
      content: {
        "application/json": {
          schema: updateCartItemSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: "Item atualizado",
      content: {
        "application/json": {
          schema: cartItemSchema,
        },
      },
    },
    400: {
      description: "Parâmetros inválidos",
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
          schema: errorSchema,
        },
      },
    },
    404: {
      description: "Item não encontrado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: "Erro interno",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

cartRoutes.openapi(updateCartItemRoute, async (c) => {
  const user = ensureUser(c);
  const { itemId } = c.req.valid("param");
  const body = c.req.valid("json");

  const [error, item] = await tryCatch(
    updateCartItem({
      userId: user.id,
      itemId,
      quantity: body.quantity,
    }),
  );

  if (error || !item) {
    console.error(error);
    throw new HTTPException(
      error instanceof HTTPException ? error.status : 500,
      {
        message:
          error instanceof HTTPException
            ? error.message
            : "Não foi possível atualizar o item.",
      },
    );
  }

  return c.json(item, 200);
});

const deleteCartItemRoute = createRoute({
  method: "delete",
  path: "/{itemId}",
  tags: ["Sacola"],
  summary: "Remove um item da sacola",
  request: {
    params: z.object({
      itemId: z.string().uuid(),
    }),
  },
  responses: {
    204: {
      description: "Item removido",
    },
    401: {
      description: "Não autenticado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    404: {
      description: "Item não encontrado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: "Erro interno",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

cartRoutes.openapi(deleteCartItemRoute, async (c) => {
  const user = ensureUser(c);
  const { itemId } = c.req.valid("param");

  const [error] = await tryCatch(
    deleteCartItem({
      userId: user.id,
      itemId,
    }),
  );

  if (error) {
    console.error(error);
    throw new HTTPException(
      error instanceof HTTPException ? error.status : 500,
      {
        message:
          error instanceof HTTPException
            ? error.message
            : "Não foi possível remover o item.",
      },
    );
  }

  return c.body(null, 204);
});

const clearCartRoute = createRoute({
  method: "delete",
  path: "/",
  tags: ["Sacola"],
  summary: "Esvazia a sacola",
  responses: {
    204: { description: "Sacola esvaziada" },
    401: {
      description: "Não autenticado",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
    500: {
      description: "Erro interno",
      content: {
        "application/json": {
          schema: errorSchema,
        },
      },
    },
  },
});

cartRoutes.openapi(clearCartRoute, async (c) => {
  const user = ensureUser(c);

  const [error] = await tryCatch(emptyCart(user.id));

  if (error) {
    console.error(error);
    throw new HTTPException(500, {
      message: "Não foi possível esvaziar a sacola.",
    });
  }

  return c.body(null, 204);
});
