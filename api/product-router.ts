import { z } from "zod";
import { eq, and, like, desc, sql } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { products } from "@db/schema";

const listInput = z.object({
  categoryId: z.number().optional(),
  search: z.string().optional(),
  inStock: z.boolean().optional(),
  isBestseller: z.boolean().optional(),
  sortBy: z.enum(["price_asc", "price_desc", "newest", "rating"]).optional(),
  page: z.number().default(1),
  limit: z.number().default(12),
});

export const productRouter = createRouter({
  list: publicQuery
    .input(listInput)
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];

      if (input.categoryId) {
        conditions.push(eq(products.categoryId, input.categoryId));
      }
      if (input.search) {
        conditions.push(like(products.name, `%${input.search}%`));
      }
      if (input.inStock !== undefined) {
        conditions.push(eq(products.inStock, input.inStock));
      }
      if (input.isBestseller !== undefined) {
        conditions.push(eq(products.isBestseller, input.isBestseller));
      }

      const where = conditions.length > 0 ? and(...conditions) : undefined;

      let orderBy;
      switch (input.sortBy) {
        case "price_asc":
          orderBy = products.basePrice;
          break;
        case "price_desc":
          orderBy = desc(products.basePrice);
          break;
        case "rating":
          orderBy = desc(products.rating);
          break;
        case "newest":
        default:
          orderBy = desc(products.createdAt);
      }

      const result = await db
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
          isNew: products.isNew,
          categoryId: products.categoryId,
          createdAt: products.createdAt,
        })
        .from(products)
        .where(where)
        .orderBy(orderBy)
        .limit(input.limit)
        .offset((input.page - 1) * input.limit);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(products)
        .where(where);

      return {
        products: result,
        totalCount: Number(countResult[0]?.count ?? 0),
      };
    }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const product = await db
        .select()
        .from(products)
        .where(eq(products.slug, input.slug))
        .limit(1);

      if (!product[0]) return null;

      return product[0];
    }),

  getBestsellers: publicQuery.query(async () => {
    const db = getDb();
    return db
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
      .where(eq(products.isBestseller, true))
      .orderBy(desc(products.rating))
      .limit(6);
  }),

  getNewReleases: publicQuery.query(async () => {
    const db = getDb();
    return db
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
      })
      .from(products)
      .where(eq(products.isNew, true))
      .orderBy(desc(products.createdAt))
      .limit(8);
  }),
});
