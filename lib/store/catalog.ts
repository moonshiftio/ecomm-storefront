// Server-side catalog accessors. Every function awaits the lazy bootstrap so
// a fresh clone seeds itself on the first request.

import { and, asc, desc, eq, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { categories, products, type Category, type Product } from "@/lib/db/domain";
import { ensureStoreReady } from "@/lib/db/ensure";

export async function listCategories(): Promise<Category[]> {
  await ensureStoreReady();
  return db.select().from(categories).orderBy(asc(categories.sort));
}

export async function listProducts(categorySlug?: string): Promise<Product[]> {
  await ensureStoreReady();
  if (categorySlug) {
    return db
      .select()
      .from(products)
      .where(eq(products.categorySlug, categorySlug))
      .orderBy(asc(products.name));
  }
  return db.select().from(products).orderBy(asc(products.name));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await ensureStoreReady();
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function listFeaturedProducts(limit = 4): Promise<Product[]> {
  await ensureStoreReady();
  return db
    .select()
    .from(products)
    .where(eq(products.featured, true))
    .orderBy(desc(products.priceCents))
    .limit(limit);
}

export async function listRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  await ensureStoreReady();
  return db
    .select()
    .from(products)
    .where(and(eq(products.categorySlug, product.categorySlug), ne(products.id, product.id)))
    .orderBy(asc(products.name))
    .limit(limit);
}
