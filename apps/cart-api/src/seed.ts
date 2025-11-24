import { eq } from "drizzle-orm";
import { db } from "./lib/db/index.js";
import { coupons } from "./lib/db/schemas/db-schema.js";

async function seed() {
  console.log("🌱 Starting seed...");

  const couponsToInsert = [
    {
      code: "PROMO10",
      type: "percent" as const,
      value: "10",
      minPurchase: "0",
    },
    {
      code: "FRETE",
      type: "free_shipping" as const,
      value: "0",
      minPurchase: "100",
    },
    {
      code: "BEMVINDO",
      type: "fixed" as const,
      value: "20",
      minPurchase: "50",
    },
  ];

  for (const coupon of couponsToInsert) {
    const [existing] = await db
      .select()
      .from(coupons)
      .where(eq(coupons.code, coupon.code));

    if (!existing) {
      await db.insert(coupons).values(coupon);
      console.log(`Created coupon: ${coupon.code}`);
    } else {
      console.log(`Coupon already exists: ${coupon.code}`);
    }
  }

  console.log("✅ Seed completed!");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
