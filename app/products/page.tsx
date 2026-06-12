import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { StoreShell } from "@/components/store/store-shell";
import { ProductCard } from "@/components/store/product-card";
import { listCategories, listProducts } from "@/lib/store/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse hand-poured candles, woven throws, and small-batch ceramics from Hearth & Pine.",
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;
  const categories = await listCategories();
  const activeCategory = categories.find((c) => c.slug === category)?.slug;
  const products = await listProducts(activeCategory);
  const activeLabel = categories.find((c) => c.slug === activeCategory)?.name ?? "Everything";

  return (
    <StoreShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <header>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">The shop</p>
          <h1 className="mt-2 font-display text-4xl italic tracking-tight sm:text-5xl">
            {activeLabel}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Everything is made in our Vermont workshop in batches small enough
            to carry downstairs. When a piece sells out, it returns with the
            next firing.
          </p>
        </header>

        {/* Category filter chips */}
        <nav aria-label="Filter by category" className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/products"
            aria-current={!activeCategory ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              !activeCategory
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-ember/50 hover:text-foreground",
            )}
          >
            All goods
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              aria-current={activeCategory === cat.slug ? "page" : undefined}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                activeCategory === cat.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-ember/50 hover:text-foreground",
              )}
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground" aria-live="polite">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>

        {products.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-border p-12 text-center">
            <p className="font-display text-xl italic">The kiln is still warm</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Nothing on this shelf right now. New batches land most Fridays.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-block text-sm font-medium text-ember underline-offset-4 hover:underline"
            >
              Browse everything instead
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </StoreShell>
  );
}
