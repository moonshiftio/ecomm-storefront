import Link from "next/link";

const SHOP_LINKS = [
  { href: "/products", label: "Shop all" },
  { href: "/products?category=candles", label: "Candles" },
  { href: "/products?category=textiles", label: "Throws & Textiles" },
  { href: "/products?category=ceramics", label: "Ceramics" },
];

const HOUSE_LINKS = [
  { href: "/#story", label: "Our story" },
  { href: "/checkout", label: "Checkout" },
  { href: "/login", label: "Account" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl italic tracking-tight">Hearth &amp; Pine</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Candles, throws, and ceramics made in small batches from our workshop
            in the Green Mountains. Goods for rooms where people actually sit.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Mill Lane Workshop <span aria-hidden="true" className="text-ember">&#9670;</span> Putney, Vermont
          </p>
        </div>
        <nav aria-label="Shop links">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Shop</h2>
          <ul className="mt-4 space-y-2.5">
            {SHOP_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="House links">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">The house</h2>
          <ul className="mt-4 space-y-2.5">
            {HOUSE_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          A fictional storefront template. No real orders are fulfilled and no payment is collected.
        </p>
      </div>
    </footer>
  );
}
