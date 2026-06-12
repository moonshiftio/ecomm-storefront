// CLI seed entrypoint: `bun run db:seed`. The app also auto-seeds itself on
// first request via lib/db/ensure.ts, so this script is optional and mainly
// useful for resetting a wiped database before boot.

import { ensureStoreReady } from "./ensure";
import { db } from "./index";
import { categories, products } from "./domain";

async function main() {
  await ensureStoreReady();
  const cats = await db.select().from(categories);
  const prods = await db.select().from(products);
  console.log(`Seed complete: ${cats.length} categories, ${prods.length} products.`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
