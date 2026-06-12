"use client";

// Slide-over basket built on the Radix Dialog primitive (already a starter
// dependency). Quantity edit, remove, free-shipping meter, and a checkout
// link. Opens automatically when an item is added.

import * as React from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductArt } from "@/components/store/product-art";
import { useCart } from "@/components/store/cart-context";
import { formatPrice, FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/store/format";

export function CartDrawer() {
  const { items, subtotalCents, drawerOpen, setDrawerOpen, closeDrawer, setQuantity, removeItem } =
    useCart();

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents);
  const freeProgress = Math.min(1, subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS);

  return (
    <DialogPrimitive.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay data-hp-overlay className="fixed inset-0 z-50 bg-black/45" />
        <DialogPrimitive.Content
          data-hp-drawer
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background shadow-2xl outline-none"
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <DialogPrimitive.Title className="font-display text-xl italic">
              Your basket
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close basket">
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </DialogPrimitive.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                <ShoppingBasket className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg">Nothing in here yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  The kettle is on. Go pick something warm.
                </p>
              </div>
              <Button asChild onClick={closeDrawer}>
                <Link href="/products">Browse the shop</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="border-b border-border px-5 py-3">
                {remainingForFree > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{formatPrice(remainingForFree)}</span>{" "}
                    away from free shipping
                  </p>
                ) : (
                  <p className="text-xs font-medium text-pine-deep">
                    Your order ships free
                  </p>
                )}
                <div
                  className="mt-2 h-1 overflow-hidden rounded-full bg-secondary"
                  role="progressbar"
                  aria-label="Progress toward free shipping"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(freeProgress * 100)}
                >
                  <div
                    className="h-full rounded-full bg-ember transition-all"
                    style={{ width: `${freeProgress * 100}%` }}
                  />
                </div>
              </div>

              <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
                {items.map((item) => (
                  <li key={item.slug} className="flex gap-4 py-4">
                    <Link href={`/products/${item.slug}`} onClick={closeDrawer} className="shrink-0">
                      <ProductArt
                        name={item.name}
                        tone={item.tone}
                        caption={false}
                        monogramClassName="text-xl"
                        className="h-20 w-16 rounded-md"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="truncate font-display text-base hover:text-ember"
                        >
                          {item.name}
                        </Link>
                        <span className="font-mono text-sm tabular-nums">
                          {formatPrice(item.priceCents * item.quantity)}
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div
                          className="flex items-center rounded-md border border-border"
                          role="group"
                          aria-label={`Quantity for ${item.name}`}
                        >
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-r-none"
                            onClick={() => setQuantity(item.slug, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                          <span className="w-8 text-center font-mono text-xs tabular-nums" aria-live="polite">
                            {item.quantity}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-l-none"
                            onClick={() => setQuantity(item.slug, item.quantity + 1)}
                            disabled={item.quantity >= 12}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="gap-1.5 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.slug)}
                          aria-label={`Remove ${item.name} from basket`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-border px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono text-base tabular-nums">{formatPrice(subtotalCents)}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Shipping calculated at checkout.
                </p>
                <Button asChild size="lg" className="mt-4 w-full" onClick={closeDrawer}>
                  <Link href="/checkout">Continue to checkout</Link>
                </Button>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
