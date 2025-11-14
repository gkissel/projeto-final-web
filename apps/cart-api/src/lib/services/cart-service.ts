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
} from "../db/repositories/cart-repository.js";
import type { CartItem } from "../db/schemas/db-schema.js";

export type CartItemResponse = {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  product: Product;
};

export type CartSummary = {
  totalItems: number;
  totalQuantity: number;
  totalAmount: number;
};

export type CartResponse = {
  items: CartItemResponse[];
  summary: CartSummary;
};

function toNumber(value: string | number) {
  return typeof value === "number" ? value : Number(value);
}

function buildCartItemResponse(
  item: CartItem,
  product: Product,
): CartItemResponse {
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
}

async function fetchProduct(productId: string, accessToken?: string) {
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
}

export async function getCart(
  userId: string,
  accessToken?: string,
): Promise<CartResponse> {
  const items = await listCartItems(userId);

  if (items.length === 0) {
    return {
      items: [],
      summary: {
        totalItems: 0,
        totalQuantity: 0,
        totalAmount: 0,
      },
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

export async function addItemToCart({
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

export async function updateCartItem({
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

export async function deleteCartItem({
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

export async function emptyCart(userId: string) {
  await clearUserCart(userId);
}
