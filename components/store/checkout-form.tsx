"use client";

// Checkout: summary + address form. Posts to /api/orders, which re-prices
// the basket server-side and writes the order. No payment is collected;
// this template stops at order capture by design.

import * as React from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductArt } from "@/components/store/product-art";
import { useCart } from "@/components/store/cart-context";
import { formatPrice, shippingForSubtotal } from "@/lib/store/format";

type Confirmation = {
  orderNumber: string;
  totalCents: number;
  email: string;
};

export function CheckoutForm() {
  const { items, subtotalCents, hydrated, clear } = useCart();
  const [submitting, setSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [confirmation, setConfirmation] = React.useState<Confirmation | null>(null);

  const shippingCents = shippingForSubtotal(subtotalCents);
  const totalCents = subtotalCents + shippingCents;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      customer: {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        address1: String(form.get("address1") ?? ""),
        address2: String(form.get("address2") ?? ""),
        city: String(form.get("city") ?? ""),
        region: String(form.get("region") ?? ""),
        postalCode: String(form.get("postalCode") ?? ""),
      },
      items: items.map((it) => ({ slug: it.slug, quantity: it.quantity })),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { orderNumber?: string; totalCents?: number; error?: string };
      if (!res.ok || !data.orderNumber) {
        setServerError(data.error ?? "We could not place the order. Please try again.");
        return;
      }
      setConfirmation({
        orderNumber: data.orderNumber,
        totalCents: data.totalCents ?? totalCents,
        email: payload.customer.email,
      });
      clear();
    } catch {
      setServerError("Network hiccup. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-border bg-card p-8 text-center sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pine-deep/15">
          <CircleCheck className="h-7 w-7 text-pine-deep" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-ember">
          Order placed
        </p>
        <h2 className="mt-2 font-display text-3xl italic tracking-tight">
          The workshop has your order
        </h2>
        <p className="mt-4 font-mono text-2xl tracking-wide" data-testid="order-number">
          {confirmation.orderNumber}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          A confirmation for {formatPrice(confirmation.totalCents)} is on its way
          to {confirmation.email}. We pack on Tuesdays and Fridays; yours leaves
          with the next run.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link href="/products">Keep browsing</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-dashed border-border p-12 text-center">
        <h2 className="font-display text-2xl italic">Your basket is empty</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Checkout works better with something to check out. The candles are
          that way.
        </p>
        <Button asChild className="mt-6">
          <Link href="/products">Browse the shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      {/* Address form */}
      <form onSubmit={handleSubmit} noValidate={false} className="order-2 lg:order-1">
        <h2 className="font-display text-2xl italic">Where should it go?</h2>

        {serverError ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive"
          >
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {serverError}
          </div>
        ) : null}

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" autoComplete="name" required minLength={2} placeholder="Rowan Whitaker" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="rowan@example.com"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address1">Street address</Label>
            <Input
              id="address1"
              name="address1"
              autoComplete="address-line1"
              required
              minLength={4}
              placeholder="18 Mill Lane"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address2">
              Apartment, suite <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input id="address2" name="address2" autoComplete="address-line2" placeholder="Unit 3" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" name="city" autoComplete="address-level2" required minLength={2} placeholder="Putney" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="region">State / region</Label>
            <Input
              id="region"
              name="region"
              autoComplete="address-level1"
              required
              minLength={2}
              placeholder="Vermont"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="postalCode">Postal code</Label>
            <Input
              id="postalCode"
              name="postalCode"
              autoComplete="postal-code"
              required
              minLength={3}
              placeholder="05346"
            />
          </div>
        </div>

        <Button type="submit" size="lg" className="mt-8 w-full gap-2 sm:w-auto sm:px-12" disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Placing order
            </>
          ) : (
            `Place order for ${formatPrice(totalCents)}`
          )}
        </Button>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Demo checkout: your order is recorded, but no payment is collected
          and nothing ships.
        </p>
      </form>

      {/* Summary */}
      <aside className="order-1 lg:order-2">
        <div className="rounded-lg border border-border bg-card p-5 lg:sticky lg:top-32">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Order summary
          </h2>
          {!hydrated ? (
            <p className="mt-4 text-sm text-muted-foreground">Loading your basket...</p>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-border">
                {items.map((item) => (
                  <li key={item.slug} className="flex items-center gap-3 py-3">
                    <ProductArt
                      name={item.name}
                      tone={item.tone}
                      caption={false}
                      monogramClassName="text-base"
                      className="h-12 w-10 shrink-0 rounded"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
                    </div>
                    <span className="font-mono text-sm tabular-nums">
                      {formatPrice(item.priceCents * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="mt-2 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(subtotalCents)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="font-mono tabular-nums">
                    {shippingCents === 0 ? "Free" : formatPrice(shippingCents)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
                  <dt>Total</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(totalCents)}</dd>
                </div>
              </dl>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
