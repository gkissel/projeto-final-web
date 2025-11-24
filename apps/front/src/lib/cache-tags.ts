export const CACHE_TAGS = {
  products: "products",
  productById: (id: string) => `product-${id}`,
  cart: (userId?: string) => (userId ? `cart-${userId}` : "cart"),
} as const;
