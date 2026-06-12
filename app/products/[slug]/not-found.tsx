import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StoreShell } from "@/components/store/store-shell";

export default function ProductNotFound() {
  return (
    <StoreShell>
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-ember">Sold through</p>
        <h1 className="mt-3 font-display text-4xl italic tracking-tight">
          That piece is not on the shelf
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Either it sold out before the page caught up, or the link has a typo.
          The rest of the kiln load is still up for grabs.
        </p>
        <Button asChild className="mt-8">
          <Link href="/products">Back to the shop</Link>
        </Button>
      </div>
    </StoreShell>
  );
}
