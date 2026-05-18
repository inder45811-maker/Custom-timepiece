import { z } from "zod";
import { eq } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { categories, products } from "@db/schema";

export const categoryRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(categories)
      .orderBy(categories.sortOrder);
  }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, input.slug))
        .limit(1);

      if (!category[0]) return null;

      const categoryProducts = await db
        .select({
          id: products.id,
          name: products.name,
          slug: products.slug,
          shortDescription: products.shortDescription,
          basePrice: products.basePrice,
          salePrice: products.salePrice,
          image: products.image,
          rating: products.rating,
          reviewCount: products.reviewCount,
          inStock: products.inStock,
          isBestseller: products.isBestseller,
        })
        .from(products)
        .where(eq(products.categoryId, category[0].id));

      return {
        ...category[0],
        products: categoryProducts,
      };
    }),
});
