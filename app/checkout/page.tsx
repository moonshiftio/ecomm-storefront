import type { Metadata } from "next";
import { StoreShell } from "@/components/store/store-shell";
import { CheckoutForm } from "@/components/store/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Tell us where to send the warm things.",
};

export default function CheckoutPage() {
  return (
    <StoreShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <header className="mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Almost there
          </p>
          <h1 className="mt-2 font-display text-4xl italic tracking-tight sm:text-5xl">Checkout</h1>
        </header>
        <CheckoutForm />
      </div>
    </StoreShell>
  );
}
