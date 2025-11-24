import { faker } from "@faker-js/faker";
import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "./lib/db";
import { products } from "./lib/db/schemas/db-schema";

const CATEGORIES = [
  "Camisetas",
  "Calças",
  "Casacos",
  "Calçados",
  "Acessórios",
  "Moletons",
  "Camisas",
  "Bermudas",
];

function generateProduct() {
  const title = faker.commerce.productName();
  const slug =
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") +
    "-" +
    faker.string.alphanumeric(4);

  return {
    title,
    slug,
    description: faker.commerce.productDescription(),
    price: faker.commerce.price({ min: 50, max: 500 }),
    stock: faker.number.int({ min: 0, max: 100 }),
    category: faker.helpers.arrayElement(CATEGORIES),
    imageUrl: faker.image.urlPicsumPhotos({ width: 800, height: 800 }),
  };
}

async function seed() {
  console.log("🌱 Starting seed...");

  try {
    const items = Array.from({ length: 50 }, generateProduct);

    for (const item of items) {
      // Check if product with same slug exists to avoid duplicates
      const [existing] = await db
        .select()
        .from(products)
        .where(eq(products.slug, item.slug))
        .limit(1);

      if (!existing) {
        await db.insert(products).values({
          id: randomUUID(),
          ...item,
        });
        console.log(`Created product: ${item.title}`);
      } else {
        console.log(`Skipping existing product: ${item.title}`);
      }
    }

    console.log("✅ Seed completed successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

seed();
