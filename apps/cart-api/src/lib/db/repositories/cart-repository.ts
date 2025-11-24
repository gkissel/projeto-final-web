import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "../index.js";
import { cartItems, carts, coupons } from "../schemas/db-schema.js";

export type UpsertCartItemInput = {
  userId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
};

export async function listCartItems(userId: string) {
  return db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId))
    .orderBy(desc(cartItems.createdAt));
}

export async function upsertCartItem({
  userId,
  productId,
  quantity,
  unitPrice,
}: UpsertCartItemInput) {
  const [item] = await db
    .insert(cartItems)
    .values({
      userId,
      productId,
      quantity,
      unitPrice: unitPrice.toFixed(2),
    })
    .onConflictDoUpdate({
      target: [cartItems.userId, cartItems.productId],
      set: {
        quantity: sql`${cartItems.quantity} + ${quantity}`,
        unitPrice: unitPrice.toFixed(2),
        updatedAt: new Date(),
      },
    })
    .returning();

  return item ?? null;
}

export async function updateCartItemQuantity({
  itemId,
  userId,
  quantity,
}: {
  itemId: string;
  userId: string;
  quantity: number;
}) {
  const [item] = await db
    .update(cartItems)
    .set({
      quantity,
      updatedAt: new Date(),
    })
    .where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)))
    .returning();

  return item ?? null;
}

export async function removeCartItem({
  itemId,
  userId,
}: {
  itemId: string;
  userId: string;
}) {
  const [item] = await db
    .delete(cartItems)
    .where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)))
    .returning();

  return item ?? null;
}

export async function clearUserCart(userId: string) {
  return db
    .delete(cartItems)
    .where(eq(cartItems.userId, userId))
    .returning({ id: cartItems.id });
}

export async function removeItemsByProduct({
  userId,
  productId,
}: {
  userId: string;
  productId: string;
}) {
  return db
    .delete(cartItems)
    .where(
      and(eq(cartItems.userId, userId), eq(cartItems.productId, productId)),
    );
}

export async function getCartMetadata(userId: string) {
  const [cart] = await db.select().from(carts).where(eq(carts.userId, userId));
  return cart ?? null;
}

export async function updateCartZipCode(userId: string, zipCode: string) {
  const [cart] = await db
    .insert(carts)
    .values({ userId, zipCode })
    .onConflictDoUpdate({
      target: carts.userId,
      set: { zipCode, updatedAt: new Date() },
    })
    .returning();
  return cart;
}

export async function updateCartCoupon(
  userId: string,
  couponCode: string | null,
) {
  const [cart] = await db
    .insert(carts)
    .values({ userId, couponCode })
    .onConflictDoUpdate({
      target: carts.userId,
      set: { couponCode, updatedAt: new Date() },
    })
    .returning();
  return cart;
}

export async function getCoupon(code: string) {
  const [coupon] = await db
    .select()
    .from(coupons)
    .where(eq(coupons.code, code));
  return coupon ?? null;
}

export async function removeCartCoupon(userId: string) {
  const [cart] = await db
    .update(carts)
    .set({ couponCode: null, updatedAt: new Date() })
    .where(eq(carts.userId, userId))
    .returning();
  return cart;
}
