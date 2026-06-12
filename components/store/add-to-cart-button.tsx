"use client";

import * as React from "react";
import { Minus, Plus, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/store/cart-context";

type AddToCartButtonProps = {
  product: {
    slug: string;
    name: string;
    priceCents: number;
    tone: string;
    categorySlug: string;
  };
  /** "full" renders a quantity stepper + large button (detail page). */
  layout?: "full" | "compact";
};

export function AddToCartButton({ product, layout = "compact" }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = React.useState(1);
  const [justAdded, setJustAdded] = React.useState(false);

  const add = (qty: number) => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        priceCents: product.priceCents,
        tone: product.tone,
        categorySlug: product.categorySlug,
      },
      qty,
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  if (layout === "compact") {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="gap-1.5"
        onClick={() => add(1)}
        aria-label={`Add ${product.name} to basket`}
      >
        <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
        Add
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        className="flex items-center rounded-md border border-border bg-card"
        role="group"
        aria-label="Quantity"
      >
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-11 w-11 rounded-r-none"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </Button>
        <span className="w-10 text-center font-mono text-sm tabular-nums" aria-live="polite">
          {quantity}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-11 w-11 rounded-l-none"
          onClick={() => setQuantity((q) => Math.min(12, q + 1))}
          disabled={quantity >= 12}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <Button type="button" size="lg" className="flex-1 gap-2 sm:flex-none sm:px-10" onClick={() => add(quantity)}>
        <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
        {justAdded ? "Added to basket" : "Add to basket"}
      </Button>
    </div>
  );
}
