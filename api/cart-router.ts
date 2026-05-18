import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { cartItems, products } from "@db/schema";
import { TRPCError } from "@trpc/server";

function getSessionId(headers: Headers): string {
  const cookie = headers.get("cookie") || "";
  const match = cookie.match(/sessionId=([^;]+)/);
  if (match) return match[1];
  const sid = `sess_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  return sid;
}

export const cartRouter = createRouter({
  get: publicQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user?.id;
    const sessionId = getSessionId(ctx.req.headers);

    const items = userId
      ? await db.select().from(cartItems).where(eq(cartItems.userId, userId))
      : await db.select().from(cartItems).where(eq(cartItems.sessionId, sessionId));

    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await db
          .select()
          .from(products)
          .where(eq(products.id, item.productId))
          .limit(1);
        return {
          ...item,
          product: product[0] ?? null,
        };
      })
    );

    return itemsWithProducts;
  }),

  getCount: publicQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user?.id;
    const sessionId = getSessionId(ctx.req.headers);

    const items = userId
      ? await db.select({ quantity: cartItems.quantity }).from(cartItems).where(eq(cartItems.userId, userId))
      : await db.select({ quantity: cartItems.quantity }).from(cartItems).where(eq(cartItems.sessionId, sessionId));

    const count = items.reduce((sum, item) => sum + (item.quantity ?? 1), 0);
    return { count };
  }),

  add: publicQuery
    .input(
      z.object({
        productId: z.number(),
        configuration: z.record(z.string(), z.string()).default({}),
        quantity: z.number().default(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user?.id;
      const sessionId = getSessionId(ctx.req.headers);

      const product = await db
        .select()
        .from(products)
        .where(eq(products.id, input.productId))
        .limit(1);

      if (!product[0]) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Product not found" });
      }

      let existing;
      if (userId) {
        existing = await db
          .select()
          .from(cartItems)
          .where(
            and(
              eq(cartItems.userId, userId),
              eq(cartItems.productId, input.productId)
            )
          )
          .limit(1);
      } else {
        existing = await db
          .select()
          .from(cartItems)
          .where(
            and(
              eq(cartItems.sessionId, sessionId),
              eq(cartItems.productId, input.productId)
            )
          )
          .limit(1);
      }

      if (existing[0]) {
        await db
          .update(cartItems)
          .set({
            quantity: (existing[0].quantity ?? 1) + input.quantity,
            configuration: input.configuration,
          })
          .where(eq(cartItems.id, existing[0].id));
        return { ...existing[0], quantity: (existing[0].quantity ?? 1) + input.quantity };
      }

      const result = await db.insert(cartItems).values({
        userId: userId ?? null,
        sessionId: userId ? null : sessionId,
        productId: input.productId,
        configuration: input.configuration,
        quantity: input.quantity,
        unitPrice: product[0].basePrice,
      });

      return { id: Number(result[0].insertId), ...input, unitPrice: product[0].basePrice };
    }),

  updateQuantity: publicQuery
    .input(z.object({ cartItemId: z.number(), quantity: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      if (input.quantity <= 0) {
        await db.delete(cartItems).where(eq(cartItems.id, input.cartItemId));
        return { success: true };
      }
      await db
        .update(cartItems)
        .set({ quantity: input.quantity })
        .where(eq(cartItems.id, input.cartItemId));
      return { success: true };
    }),

  remove: publicQuery
    .input(z.object({ cartItemId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(cartItems).where(eq(cartItems.id, input.cartItemId));
      return { success: true };
    }),

  clear: publicQuery.mutation(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user?.id;
    const sessionId = getSessionId(ctx.req.headers);

    if (userId) {
      await db.delete(cartItems).where(eq(cartItems.userId, userId));
    } else {
      await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    }
    return { success: true };
  }),

  mergeGuestCart: authedQuery
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;

      const guestItems = await db
        .select()
        .from(cartItems)
        .where(eq(cartItems.sessionId, input.sessionId));

      for (const item of guestItems) {
        const existing = await db
          .select()
          .from(cartItems)
          .where(
            and(eq(cartItems.userId, userId), eq(cartItems.productId, item.productId))
          )
          .limit(1);

        if (existing[0]) {
          await db
            .update(cartItems)
            .set({
              quantity: (existing[0].quantity ?? 1) + (item.quantity ?? 1),
            })
            .where(eq(cartItems.id, existing[0].id));
        } else {
          await db.insert(cartItems).values({
            userId,
            sessionId: null,
            productId: item.productId,
            configuration: item.configuration,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          });
        }
      }

      await db.delete(cartItems).where(eq(cartItems.sessionId, input.sessionId));
      return { success: true };
    }),
});
