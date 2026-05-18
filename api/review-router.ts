import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { reviews } from "@db/schema";

export const reviewRouter = createRouter({
  list: publicQuery
    .input(z.object({ productId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(reviews)
        .where(eq(reviews.productId, input.productId))
        .orderBy(desc(reviews.createdAt));
    }),

  getRecent: publicQuery
    .input(z.object({ limit: z.number().default(6) }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(reviews)
        .orderBy(desc(reviews.createdAt))
        .limit(input?.limit ?? 6);
    }),
});
