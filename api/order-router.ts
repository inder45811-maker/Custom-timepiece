import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { orders, orderItems, cartItems, products } from "@db/schema";
import { TRPCError } from "@trpc/server";

function generateOrderNumber(): string {
  const prefix = "CT";
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export const orderRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        shippingAddress: z.object({
          fullName: z.string(),
          address1: z.string(),
          address2: z.string().optional(),
          city: z.string(),
          state: z.string(),
          postalCode: z.string(),
          country: z.string(),
          phone: z.string(),
        }),
        email: z.string().email(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user?.id ?? null;

      // Get cart items
      const items = userId
        ? await db.select().from(cartItems).where(eq(cartItems.userId, userId))
        : [];

      if (items.length === 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Cart is empty" });
      }

      let subtotal = 0;
      const orderItemsData: Array<{
        productId: number;
        productName: string;
        configuration: unknown;
        quantity: number;
        unitPrice: string;
      }> = [];

      for (const item of items) {
        const product = await db
          .select()
          .from(products)
          .where(eq(products.id, item.productId))
          .limit(1);

        if (!product[0]) continue;

        const price = Number(item.unitPrice);
        const qty = item.quantity ?? 1;
        subtotal += price * qty;

        orderItemsData.push({
          productId: item.productId,
          productName: product[0].name,
          configuration: item.configuration,
          quantity: qty,
          unitPrice: price.toFixed(2),
        });
      }

      const shippingCost = subtotal > 200 ? 0 : 15;
      const total = subtotal + shippingCost;

      const orderNumber = generateOrderNumber();

      const orderResult = await db.insert(orders).values({
        orderNumber,
        userId: userId ?? undefined,
        status: "processing",
        subtotal: subtotal.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        total: total.toFixed(2),
        shippingAddress: input.shippingAddress,
        email: input.email,
        notes: input.notes ?? null,
      });

      const orderId = Number(orderResult[0].insertId);

      for (const item of orderItemsData) {
        await db.insert(orderItems).values({
          orderId,
          productId: item.productId,
          productName: item.productName,
          configuration: item.configuration,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        });
      }

      // Clear cart
      if (userId) {
        await db.delete(cartItems).where(eq(cartItems.userId, userId));
      }

      return {
        orderId,
        orderNumber,
        total,
        status: "processing",
      };
    }),

  getByNumber: publicQuery
    .input(z.object({ orderNumber: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const order = await db
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, input.orderNumber))
        .limit(1);

      if (!order[0]) return null;

      const items = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, order[0].id));

      return { ...order[0], items };
    }),

  getMyOrders: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, ctx.user.id))
      .orderBy(desc(orders.createdAt));

    const ordersWithItems = await Promise.all(
      userOrders.map(async (order) => {
        const items = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, order.id));
        return { ...order, items };
      })
    );

    return ordersWithItems;
  }),
});
