import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { StoreShell } from "@/components/store/store-shell";
import { ProductCard } from "@/components/store/product-card";
import { ProductArt } from "@/components/store/product-art";
import { listCategories, listFeaturedProducts } from "@/lib/store/catalog";

const VALUES = [
  "Hand-poured in small batches",
  "Natural wool, wax, and clay",
  "Ships in two days",
  "Made in Vermont",
];

export default async function HomePage() {
  const [featured, categories] = await Promise.all([listFeaturedProducts(4), listCategories()]);
  const heroTiles = featured.slice(0, 3);

  return (
    <StoreShell>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-ember">
              <span aria-hidden="true">&#9670;</span> The Autumn Pour, now open
            </p>
            <h1 className="mt-5 font-display text-5xl italic leading-[1.05] tracking-tight sm:text-6xl">
              Goods for the warm half of the house
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Candles poured by hand, throws woven to outlast the decade, and
              stoneware glazed in a kiln we still light with matches. Everything
              here was made to be used, nightly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2">
                <Link href="/products">
                  Shop the collection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#story">Our story</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3" aria-hidden="true">
            {heroTiles.map((p, i) => (
              <ProductArt
                key={p.id}
                name={p.name}
                tone={p.tone}
                caption={false}
                monogramClassName="text-4xl"
                variant={(i % 4) as 0 | 1 | 2 | 3}
                className={
                  i === 1
                    ? "aspect-[3/5] -translate-y-4 rounded-lg"
                    : "aspect-[3/5] translate-y-4 rounded-lg"
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section aria-label="What we stand for" className="border-b border-border bg-card">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-4 sm:px-6">
          {VALUES.map((v, i) => (
            <li key={v} className="flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {i > 0 ? (
                <span aria-hidden="true" className="hidden text-ember sm:inline">
                  &#9670;
                </span>
              ) : null}
              {v}
            </li>
          ))}
        </ul>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">Most loved</p>
            <h2 className="mt-2 font-display text-3xl italic tracking-tight sm:text-4xl">
              The pieces people reorder
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            Shop all <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        {featured.length === 0 ? (
          <p className="mt-10 rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            The shelves are being restocked. Check back shortly.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {featured.map((product, i) => (
              <BlurFade key={product.id} delay={0.08 * i} inView>
                <ProductCard product={product} />
              </BlurFade>
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">Three shelves</p>
          <h2 className="mt-2 font-display text-3xl italic tracking-tight sm:text-4xl">
            Browse by room ritual
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group rounded-lg border border-border bg-background p-6 transition-colors hover:border-ember/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <h3 className="font-display text-2xl italic">{cat.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.tagline}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ember">
                  Explore
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <ProductArt
            name="Hearth and Pine"
            tone="pine"
            caption={false}
            monogramClassName="text-7xl"
            variant={2}
            className="aspect-[4/3] rounded-lg"
          />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">Our story</p>
            <h2 className="mt-2 font-display text-3xl italic tracking-tight sm:text-4xl">
              Started in a sugarhouse, still smells like one
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Hearth &amp; Pine began in 2019 when we converted a retired maple
              sugarhouse in Putney, Vermont into a one-kiln, two-loom workshop.
              We make fewer things than we could and better things than we
              should, because the point of a home is the evenings you spend in it.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every candle is poured by hand, every throw comes off a loom older
              than the two of us combined, and every glaze gets one chance in
              the fire. If something ever disappoints you, write to the
              workshop and we will make it right.
            </p>
            <Button asChild variant="outline" className="mt-7">
              <Link href="/products">See what came out of the kiln</Link>
            </Button>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
