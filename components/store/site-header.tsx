"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/store/cart-context";

const NAV_LINKS = [
  { href: "/products", label: "Shop all" },
  { href: "/products?category=candles", label: "Candles" },
  { href: "/products?category=textiles", label: "Textiles" },
  { href: "/products?category=ceramics", label: "Ceramics" },
];

export function SiteHeader() {
  const { count, hydrated, openDrawer } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <p className="border-b border-border bg-primary px-4 py-1.5 text-center text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primary-foreground">
        Free shipping on orders over $120
      </p>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="font-display text-xl italic tracking-tight">Hearth &amp; Pine</span>
          <span aria-hidden="true" className="hidden text-xs text-ember sm:inline">
            &#9670;
          </span>
          <span className="hidden text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground sm:inline">
            Home goods
          </span>
        </Link>

        <nav aria-label="Shop" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                pathname === "/products" && link.href === "/products" && "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            Shop
          </Link>
          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`Open basket, ${hydrated ? count : 0} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Basket</span>
            <span
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1 font-mono text-[0.7rem] tabular-nums text-white"
              aria-hidden="true"
            >
              {hydrated ? count : 0}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
