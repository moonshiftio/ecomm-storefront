import Link from "next/link";
import { ProductArt } from "@/components/store/product-art";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { formatPrice } from "@/lib/store/format";
import type { Product } from "@/lib/db/domain";

const CATEGORY_LABELS: Record<string, string> = {
  candles: "Candles",
  textiles: "Throws & Textiles",
  ceramics: "Ceramics",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label={`${product.name}, ${formatPrice(product.priceCents)}`}
      >
        <ProductArt
          name={product.name}
          tone={product.tone}
          className="aspect-[4/5] w-full rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {CATEGORY_LABELS[product.categorySlug] ?? product.categorySlug}
          </p>
          <h3 className="mt-1 truncate font-display text-lg leading-snug">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 font-mono text-sm text-foreground/80">{formatPrice(product.priceCents)}</p>
        </div>
        <div className="pt-5">
          <AddToCartButton
            product={{
              slug: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              tone: product.tone,
              categorySlug: product.categorySlug,
            }}
          />
        </div>
      </div>
    </article>
  );
}
