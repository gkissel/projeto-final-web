import { z } from "@hono/zod-openapi";

export const productSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  stock: z.number().int().min(0),
  category: z.string(),
  imageUrl: z.string().url(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const cartItemSchema = z
  .object({
    id: z.string().uuid(),
    productId: z.string().uuid(),
    quantity: z.number().int().min(1),
    unitPrice: z.number().nonnegative(),
    subtotal: z.number().nonnegative(),
    product: productSchema,
  })
  .openapi("CartItem");

export const cartSummarySchema = z
  .object({
    totalItems: z.number().int().nonnegative(),
    totalQuantity: z.number().int().nonnegative(),
    subtotal: z.number().nonnegative(),
    shipping: z.number().nonnegative(),
    discount: z.number().nonnegative(),
    totalAmount: z.number().nonnegative(),
    zipCode: z.string().nullable().optional(),
    couponCode: z.string().nullable().optional(),
  })
  .openapi("CartSummary");

export const cartSchema = z
  .object({
    items: z.array(cartItemSchema),
    summary: cartSummarySchema,
  })
  // biome-ignore lint/security/noSecrets: OpenAPI component name
  .openapi("CartResponse");

export const cartItemInputSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).default(1),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1),
});

export const cepInputSchema = z.object({
  zipCode: z.string().regex(/^\d{8}$/, "CEP deve ter 8 dígitos"),
});

export const couponInputSchema = z.object({
  code: z.string().min(1),
});
