import { and, desc, eq, ilike, type SQL, sql } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { slugify } from "../../utils/slug";
import { db } from "../index";
import { type Product, products } from "../schemas/db-schema";

export type CreateProductInput = {
  title: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
};

export type ListProductsFilters = {
  search?: string | null;
  category?: string | null;
  page: number;
  limit: number;
};

const PRODUCT_ORDER = desc(products.createdAt);

function normalizePrice(value: number) {
  return value.toFixed(2);
}

function toProductResponse(product: Product) {
  return {
    ...product,
    price: Number(product.price),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

async function ensureUniqueSlug(baseSlug: string) {
  let uniqueSlug = baseSlug;
  let attempt = 1;

  while (attempt < 5) {
    const existing = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, uniqueSlug))
      .limit(1);

    if (existing.length === 0) {
      return uniqueSlug;
    }

    uniqueSlug = `${baseSlug}-${attempt}`;
    attempt += 1;
  }

  return `${baseSlug}-${randomUUID().slice(0, 6)}`;
}

export async function createProduct(input: CreateProductInput) {
  const slugBase = slugify(input.title);
  const slug = await ensureUniqueSlug(slugBase);
  const id = randomUUID();

  const [product] = await db
    .insert(products)
    .values({
      id,
      slug,
      title: input.title,
      description: input.description,
      price: normalizePrice(input.price),
      stock: input.stock,
      category: input.category,
      imageUrl: input.imageUrl,
    })
    .returning();

  return toProductResponse(product);
}

export async function deleteProductById(id: string) {
  const [product] = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning();

  return product ? toProductResponse(product) : null;
}

export async function getProductById(id: string) {
  const result = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  return result[0] ? toProductResponse(result[0]) : null;
}

export async function listProducts(filters: ListProductsFilters) {
  const { search, category, page, limit } = filters;
  const normalizedPage = Math.max(page, 1);
  const normalizedLimit = Math.max(limit, 1);
  const offset = (normalizedPage - 1) * normalizedLimit;
  const conditions: SQL<unknown>[] = [];

  if (category) {
    conditions.push(ilike(products.category, category));
  }

  if (search) {
    conditions.push(
      sql`(${products.title} ||| ${search}) OR (${products.description} ||| ${search}) OR (${products.category} ||| ${search})`,
    );
  }

  const whereClause = conditions.length ? and(...conditions) : undefined;

  const baseQuery = db.select().from(products).$dynamic();
  const baseCountQuery = db
    .select({ count: sql<number>`count(*)` })
    .from(products)
    .$dynamic();

  const filteredQuery = whereClause ? baseQuery.where(whereClause) : baseQuery;
  const filteredCountQuery = whereClause
    ? baseCountQuery.where(whereClause)
    : baseCountQuery;

  const [items, totalResult] = await Promise.all([
    filteredQuery.orderBy(PRODUCT_ORDER).limit(normalizedLimit).offset(offset),
    filteredCountQuery,
  ]);

  const total = Number(totalResult[0]?.count ?? 0);

  return {
    items: items.map(toProductResponse),
    meta: {
      page: normalizedPage,
      limit: normalizedLimit,
      total,
      totalPages: Math.ceil(total / normalizedLimit),
    },
  };
}
