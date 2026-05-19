import { authRouter } from "./auth-router";
import { productRouter } from "./product-router";
import { categoryRouter } from "./category-router";
import { configuratorRouter } from "./configurator-router";
import { cartRouter } from "./cart-router";
import { orderRouter } from "./order-router";
import { reviewRouter } from "./review-router";
import { upgradeRouter } from "./upgrade-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  product: productRouter,
  category: categoryRouter,
  configurator: configuratorRouter,
  cart: cartRouter,
  order: orderRouter,
  review: reviewRouter,
  upgrade: upgradeRouter,
});

export type AppRouter = typeof appRouter;
