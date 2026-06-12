import { NextResponse } from "next/server";
import { z } from "zod";
import { inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { orders, orderItems, products } from "@/lib/db/domain";
import { ensureStoreReady } from "@/lib/db/ensure";
import { shippingForSubtotal } from "@/lib/store/format";

const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2, "Name is required").max(120),
    email: z.string().trim().email("A valid email is required").max(200),
    address1: z.string().trim().min(4, "Street address is required").max(200),
    address2: z.string().trim().max(200).optional().or(z.literal("")),
    city: z.string().trim().min(2, "City is required").max(100),
    region: z.string().trim().min(2, "State or region is required").max(100),
    postalCode: z.string().trim().min(3, "Postal code is required").max(20),
  }),
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        quantity: z.number().int().min(1).max(12),
      }),
    )
    .min(1, "The basket is empty"),
});

function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `HP-${stamp}${rand}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "Invalid order" },
      { status: 400 },
    );
  }

  try {
    await ensureStoreReady();
    const { customer, items } = parsed.data;

    // Re-price everything server-side; never trust client totals.
    const slugs = items.map((it) => it.slug);
    const catalogRows = await db.select().from(products).where(inArray(products.slug, slugs));
    const bySlug = new Map(catalogRows.map((p) => [p.slug, p]));

    const missing = slugs.filter((slug) => !bySlug.has(slug));
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Some items are no longer available: ${missing.join(", ")}` },
        { status: 409 },
      );
    }

    const subtotalCents = items.reduce(
      (sum, it) => sum + bySlug.get(it.slug)!.priceCents * it.quantity,
      0,
    );
    const shippingCents = shippingForSubtotal(subtotalCents);
    const totalCents = subtotalCents + shippingCents;
    const orderNumber = generateOrderNumber();

    const [order] = await db
      .insert(orders)
      .values({
        orderNumber,
        customerName: customer.name,
        email: customer.email.toLowerCase(),
        address1: customer.address1,
        address2: customer.address2 || null,
        city: customer.city,
        region: customer.region,
        postalCode: customer.postalCode,
        subtotalCents,
        shippingCents,
        totalCents,
      })
      .returning();

    await db.insert(orderItems).values(
      items.map((it) => {
        const product = bySlug.get(it.slug)!;
        return {
          orderId: order.id,
          productId: product.id,
          productName: product.name,
          unitPriceCents: product.priceCents,
          quantity: it.quantity,
        };
      }),
    );

    return NextResponse.json(
      { orderNumber, subtotalCents, shippingCents, totalCents },
      { status: 201 },
    );
  } catch (err) {
    console.error("[orders] failed to place order:", err);
    return NextResponse.json(
      { error: "We could not place the order. Please try again." },
      { status: 500 },
    );
  }
}
