// Account home: order history for the signed-in customer, matched by the
// email used at checkout (guest checkout is the primary flow; an account
// simply collects the receipts).

import Link from "next/link";
import { desc, eq, inArray } from "drizzle-orm";
import { requireSession } from "@/lib/server/auth-utils";
import { ensureStoreReady } from "@/lib/db/ensure";
import { db } from "@/lib/db";
import { orders, orderItems, type OrderItem } from "@/lib/db/domain";
import { formatPrice } from "@/lib/store/format";
import { Button } from "@/components/ui/button";

export default async function AccountOrdersPage() {
  const session = await requireSession();
  await ensureStoreReady();

  const myOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.email, session.email.toLowerCase()))
    .orderBy(desc(orders.createdAt));

  const itemsByOrder = new Map<string, OrderItem[]>();
  if (myOrders.length > 0) {
    const allItems = await db
      .select()
      .from(orderItems)
      .where(inArray(orderItems.orderId, myOrders.map((o) => o.id)));
    for (const item of allItems) {
      const list = itemsByOrder.get(item.orderId) ?? [];
      list.push(item);
      itemsByOrder.set(item.orderId, list);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl italic tracking-tight">Your orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Orders placed with {session.email} show up here.
        </p>
      </div>

      {myOrders.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <p className="font-display text-xl italic">No orders yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            When you check out with this email, the receipts collect here.
          </p>
          <Button asChild className="mt-5">
            <Link href="/products">Browse the shop</Link>
          </Button>
        </div>
      ) : (
        <ul className="space-y-4">
          {myOrders.map((order) => {
            const items = itemsByOrder.get(order.id) ?? [];
            return (
              <li key={order.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-sm tracking-wide">{order.orderNumber}</p>
                  <p className="text-xs text-muted-foreground">
                    {order.createdAt.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">
                        {item.quantity} x {item.productName}
                      </span>
                      <span className="font-mono tabular-nums">
                        {formatPrice(item.unitPriceCents * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm font-medium">
                  <span>Total{order.shippingCents === 0 ? " (free shipping)" : ""}</span>
                  <span className="font-mono tabular-nums">{formatPrice(order.totalCents)}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
