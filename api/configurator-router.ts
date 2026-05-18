import { z } from "zod";
import { eq } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { products, configOptions } from "@db/schema";

export const configuratorRouter = createRouter({
  getModels: publicQuery.query(async () => {
    const db = getDb();
    const allProducts = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        basePrice: products.basePrice,
        image: products.image,
        inStock: products.inStock,
        modelType: products.modelType,
      })
      .from(products);

    return allProducts.filter((p) =>
      ["daydate", "seikojust", "gmt", "seitona", "oak"].includes(p.modelType ?? "")
    );
  }),

  getModel: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const product = await db
        .select()
        .from(products)
        .where(eq(products.slug, input.slug))
        .limit(1);

      if (!product[0]) return null;

      const options = await db
        .select()
        .from(configOptions)
        .where(eq(configOptions.productId, product[0].id))
        .orderBy(configOptions.sortOrder);

      // Group options by groupName
      const grouped = options.reduce((acc, opt) => {
        if (!acc[opt.groupName]) {
          acc[opt.groupName] = [];
        }
        acc[opt.groupName].push(opt);
        return acc;
      }, {} as Record<string, typeof options>);

      return {
        ...product[0],
        optionGroups: grouped,
      };
    }),

  calculatePrice: publicQuery
    .input(
      z.object({
        productId: z.number(),
        configuration: z.record(z.string(), z.string()),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const product = await db
        .select()
        .from(products)
        .where(eq(products.id, input.productId))
        .limit(1);

      if (!product[0]) return { totalPrice: 0, breakdown: [] as Array<{ label: string; price: number }> };

      let totalPrice = Number(product[0].basePrice);
      const breakdown: Array<{ label: string; price: number }> = [{ label: "Base Price", price: Number(product[0].basePrice) }];

      const allOptions = await db
        .select()
        .from(configOptions)
        .where(eq(configOptions.productId, input.productId));

      for (const [groupName, value] of Object.entries(input.configuration)) {
        const option = allOptions.find(
          (o) => o.groupName === groupName && o.optionValue === value
        );
        if (option && Number(option.priceModifier) !== 0) {
          totalPrice += Number(option.priceModifier);
          breakdown.push({
            label: `${groupName}: ${option.optionLabel}`,
            price: Number(option.priceModifier),
          });
        }
      }

      return { totalPrice, breakdown };
    }),
});
