// First-boot bootstrap: creates every table (auth + domain) if missing and
// seeds the Hearth & Pine catalog when the products table is empty. Called
// lazily from every server-side catalog accessor, so `bun dev` works on a
// fresh clone with no migration step. Idempotent and memoized per process.

import { createClient } from "@libsql/client";
import { CATALOG_SEED } from "./seed-data";

const url = process.env.LIBSQL_URL ?? "file:./app.db";
const authToken = process.env.LIBSQL_AUTH_TOKEN;

const client = createClient({ url, authToken });

const DDL: string[] = [
  // Better Auth tables (column names must match lib/db/schema.ts exactly).
  `CREATE TABLE IF NOT EXISTS user (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    "emailVerified" INTEGER NOT NULL DEFAULT 0,
    name TEXT,
    image TEXT,
    "createdAt" INTEGER NOT NULL,
    "updatedAt" INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS session (
    id TEXT PRIMARY KEY,
    "userId" TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
    "expiresAt" INTEGER NOT NULL,
    token TEXT NOT NULL UNIQUE,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" INTEGER NOT NULL,
    "updatedAt" INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS account (
    id TEXT PRIMARY KEY,
    "userId" TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" INTEGER,
    "refreshTokenExpiresAt" INTEGER,
    scope TEXT,
    password TEXT,
    "createdAt" INTEGER NOT NULL,
    "updatedAt" INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS verification (
    id TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    value TEXT NOT NULL,
    "expiresAt" INTEGER NOT NULL,
    "createdAt" INTEGER,
    "updatedAt" INTEGER
  )`,
  // Storefront domain tables (column names must match lib/db/domain.ts).
  `CREATE TABLE IF NOT EXISTS categories (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    category_slug TEXT NOT NULL REFERENCES categories(slug),
    price_cents INTEGER NOT NULL,
    blurb TEXT NOT NULL,
    description TEXT NOT NULL,
    details TEXT NOT NULL,
    tone TEXT NOT NULL,
    featured INTEGER NOT NULL DEFAULT 0,
    in_stock INTEGER NOT NULL DEFAULT 1,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    address1 TEXT NOT NULL,
    address2 TEXT,
    city TEXT NOT NULL,
    region TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    subtotal_cents INTEGER NOT NULL,
    shipping_cents INTEGER NOT NULL,
    total_cents INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS order_items (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id),
    product_name TEXT NOT NULL,
    unit_price_cents INTEGER NOT NULL,
    quantity INTEGER NOT NULL
  )`,
];

async function bootstrap(): Promise<void> {
  for (const stmt of DDL) {
    await client.execute(stmt);
  }

  const existing = await client.execute("SELECT COUNT(*) AS n FROM products");
  const count = Number(existing.rows[0]?.n ?? 0);
  if (count > 0) return;

  for (const cat of CATALOG_SEED.categories) {
    await client.execute({
      sql: "INSERT OR IGNORE INTO categories (slug, name, tagline, sort) VALUES (?, ?, ?, ?)",
      args: [cat.slug, cat.name, cat.tagline, cat.sort],
    });
  }

  // drizzle's integer({ mode: "timestamp" }) stores unix SECONDS.
  const now = Math.floor(Date.now() / 1000);
  for (const p of CATALOG_SEED.products) {
    await client.execute({
      sql: `INSERT OR IGNORE INTO products
        (id, slug, name, category_slug, price_cents, blurb, description, details, tone, featured, in_stock, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
      args: [
        crypto.randomUUID(),
        p.slug,
        p.name,
        p.categorySlug,
        p.priceCents,
        p.blurb,
        p.description,
        JSON.stringify(p.details),
        p.tone,
        p.featured ? 1 : 0,
        now,
      ],
    });
  }
}

let ready: Promise<void> | null = null;

/** Ensures tables exist and the catalog is seeded. Safe to call on every request. */
export function ensureStoreReady(): Promise<void> {
  if (!ready) {
    ready = bootstrap().catch((err) => {
      ready = null; // allow retry on next request instead of caching the failure
      throw err;
    });
  }
  return ready;
}
