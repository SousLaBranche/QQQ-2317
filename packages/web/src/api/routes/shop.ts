import { z } from "zod";
import { ORPCError } from "@orpc/server";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { db } from "../database";
import { orders } from "../database/schema";
import { purchasableProducts } from "../../catalog";

const configured = () =>
  Boolean(
    process.env.SUMUP_API_KEY && process.env.SUMUP_MERCHANT_CODE && process.env.SHOP_PUBLIC_URL,
  );
// Re-enable only after checkout supports delivery terms and fees. Existing orders remain verifiable.
const newCheckoutsEnabled = false;
const paymentReady = () => newCheckoutsEnabled && configured();

export const shop = {
  config: base.handler(() => ({ paymentReady: paymentReady() })),
  checkout: base
    .input(
      z.object({
        customer: z.string().trim().min(2).max(120),
        email: z.email().max(200),
        phone: z.string().trim().min(8).max(30),
        items: z
          .array(z.object({ id: z.string(), quantity: z.number().int().min(1).max(99) }))
          .min(1)
          .max(purchasableProducts.length),
      }),
    )
    .handler(async ({ input }) => {
      if (!paymentReady())
        throw new ORPCError("PRECONDITION_FAILED", {
          message: "Le paiement SumUp n’est pas encore disponible. Appelez Céline pour commander.",
        });
      if (new Set(input.items.map((i) => i.id)).size !== input.items.length)
        throw new ORPCError("BAD_REQUEST");
      const total = input.items.reduce((sum, i) => {
        const p = purchasableProducts.find((p) => p.id === i.id);
        if (!p) throw new ORPCError("BAD_REQUEST", { message: "Produit inconnu." });
        return sum + p.price * i.quantity;
      }, 0);
      const id = crypto.randomUUID();
      await db
        .insert(orders)
        .values({
          id,
          customer: input.customer,
          email: input.email,
          phone: input.phone,
          items: JSON.stringify(input.items),
          total,
          createdAt: Date.now(),
        });
      const response = await fetch("https://api.sumup.com/v0.1/checkouts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SUMUP_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: total / 100,
          currency: "EUR",
          checkout_reference: id,
          merchant_code: process.env.SUMUP_MERCHANT_CODE,
          description: "Les Secrets de Céline — commande",
          redirect_url: `${process.env.SHOP_PUBLIC_URL}/?order=${id}`,
          hosted_checkout: { enabled: true },
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        await db.update(orders).set({ status: "CREATION_FAILED" }).where(eq(orders.id, id));
        throw new ORPCError("BAD_GATEWAY", {
          message:
            "SumUp n’a pas pu ouvrir le paiement. Aucun paiement confirmé ; contactez Céline.",
        });
      }
      const checkout = await response.json();
      if (!checkout.id || !checkout.hosted_checkout_url)
        throw new ORPCError("BAD_GATEWAY", { message: "Page SumUp indisponible." });
      const url = new URL(checkout.hosted_checkout_url);
      if (url.protocol !== "https:" || url.hostname !== "checkout.sumup.com")
        throw new ORPCError("BAD_GATEWAY");
      await db.update(orders).set({ checkoutId: checkout.id }).where(eq(orders.id, id));
      return { url: url.toString(), orderId: id };
    }),
  status: base.input(z.object({ id: z.uuid() })).handler(async ({ input }) => {
    const [order] = await db.select().from(orders).where(eq(orders.id, input.id));
    if (!order) throw new ORPCError("NOT_FOUND", { message: "Commande introuvable." });
    if (!configured() || !order.checkoutId) return { status: order.status, total: order.total };
    const response = await fetch(
      `https://api.sumup.com/v0.1/checkouts/${encodeURIComponent(order.checkoutId)}`,
      {
        headers: { Authorization: `Bearer ${process.env.SUMUP_API_KEY}` },
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok)
      throw new ORPCError("BAD_GATEWAY", {
        message: "Impossible de vérifier le paiement. Contactez Céline avant de réessayer.",
      });
    const data = await response.json();
    const status =
      data.status === "PAID" &&
      Math.round(data.amount * 100) === order.total &&
      data.currency === "EUR" &&
      data.checkout_reference === order.id &&
      data.merchant_code === process.env.SUMUP_MERCHANT_CODE
        ? "PAID"
        : data.status === "FAILED"
          ? "FAILED"
          : "PENDING";
    await db.update(orders).set({ status }).where(eq(orders.id, input.id));
    return { status, total: order.total };
  }),
};
