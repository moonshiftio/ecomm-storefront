import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Flame, Package, Undo2 } from "lucide-react";
import { StoreShell } from "@/components/store/store-shell";
import { ProductArt } from "@/components/store/product-art";
import { ProductCard } from "@/components/store/product-card";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { getProductBySlug, listRelatedProducts } from "@/lib/store/catalog";
import { formatPrice } from "@/lib/store/format";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

const CATEGORY_LABELS: Record<string, string> = {
  candles: "Candles",
  textiles: "Throws & Textiles",
  ceramics: "Ceramics",
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not found" };
  return { title: product.name, description: product.blurb };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await listRelatedProducts(product, 3);
  const categoryLabel = CATEGORY_LABELS[product.categorySlug] ?? product.categorySlug;

  return (
    <StoreShell>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-foreground">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li>
              <Link
                href={`/products?category=${product.categorySlug}`}
                className="transition-colors hover:text-foreground"
              >
                {categoryLabel}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <ProductArt
              name={product.name}
              tone={product.tone}
              caption={false}
              monogramClassName="text-8xl"
              className="aspect-square w-full rounded-lg"
            />
            <div className="mt-3 grid grid-cols-3 gap-3" aria-hidden="true">
              {[1, 2, 3].map((v) => (
                <ProductArt
                  key={v}
                  name={product.name}
                  tone={product.tone}
                  caption={false}
                  monogramClassName="text-2xl"
                  variant={v as 1 | 2 | 3}
                  className="aspect-square rounded-md"
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Studio renders shown; each piece varies batch to batch.
            </p>
          </div>

          {/* Buy panel */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">
              {categoryLabel}
            </p>
            <h1 className="mt-2 font-display text-4xl italic tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-mono text-2xl tabular-nums">{formatPrice(product.priceCents)}</p>
            <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-8">
              <AddToCartButton
                layout="full"
                product={{
                  slug: product.slug,
                  name: product.name,
                  priceCents: product.priceCents,
                  tone: product.tone,
                  categorySlug: product.categorySlug,
                }}
              />
            </div>

            <section className="mt-8 rounded-lg border border-border bg-card p-5">
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Details
              </h2>
              <ul className="mt-3 space-y-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-1.5 text-[0.5rem] text-ember">
                      &#9670;
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>
            </section>

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium">Shipping</dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Ships in 2 days. Free over $120.
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Undo2 className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium">Returns</dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    60 days, no questions, we pay postage.
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium">Made by hand</dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Small batches from our Putney workshop.
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 border-t border-border pt-12">
            <h2 className="font-display text-2xl italic tracking-tight sm:text-3xl">
              From the same shelf
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </StoreShell>
  );
}
