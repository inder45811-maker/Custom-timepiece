import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";

// In-memory upgrades data
const UPGRADES_DATA: Record<number, Array<{
  id: number;
  productId: number;
  name: string;
  description: string;
  basePrice: string;
  salePrice: string | null;
  isPopular: boolean;
}>> = {
  1: [ // DAY-DATE
    { id: 1, productId: 1, name: "Premium Rotor x1 - Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true },
    { id: 2, productId: 1, name: "Warranty Extension", description: "Extend warranty from 1 to 2 years", basePrice: "19.90", salePrice: "39.90", isPopular: true },
    { id: 3, productId: 1, name: "+5ATM Water Resistance", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "39.90", salePrice: "79.90", isPopular: true },
    { id: 4, productId: 1, name: "Sapphire AR Coating", description: "Anti-reflective coating on sapphire crystal", basePrice: "14.90", salePrice: "29.90", isPopular: false },
  ],
  2: [ // SEIKOJUST
    { id: 5, productId: 2, name: "Premium Rotor x1 - Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true },
    { id: 6, productId: 2, name: "Warranty Extension", description: "Extend warranty from 1 to 2 years", basePrice: "19.90", salePrice: "39.90", isPopular: true },
    { id: 7, productId: 2, name: "+5ATM Water Resistance", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "39.90", salePrice: "79.90", isPopular: true },
  ],
  3: [ // GMT
    { id: 8, productId: 3, name: "Premium Rotor x1 - Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true },
    { id: 9, productId: 3, name: "Warranty Extension", description: "Extend warranty from 1 to 2 years", basePrice: "19.90", salePrice: "39.90", isPopular: true },
    { id: 10, productId: 3, name: "+5ATM Water Resistance", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "39.90", salePrice: "79.90", isPopular: true },
    { id: 11, productId: 3, name: "Sapphire AR Coating", description: "Anti-reflective coating on sapphire crystal", basePrice: "14.90", salePrice: "29.90", isPopular: false },
    { id: 12, productId: 3, name: "Custom Caseback Engraving", description: "Personalize with custom text (max 20 chars)", basePrice: "9.90", salePrice: "19.90", isPopular: false },
  ],
  4: [ // SEITONA
    { id: 13, productId: 4, name: "Premium Rotor x1 - Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true },
    { id: 14, productId: 4, name: "Warranty Extension", description: "Extend warranty from 1 to 2 years", basePrice: "19.90", salePrice: "39.90", isPopular: true },
    { id: 15, productId: 4, name: "+5ATM Water Resistance", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "39.90", salePrice: "79.90", isPopular: true },
  ],
  5: [ // OAK
    { id: 16, productId: 5, name: "Premium Rotor x1 - Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true },
    { id: 17, productId: 5, name: "Warranty Extension", description: "Extend warranty from 1 to 2 years", basePrice: "19.90", salePrice: "39.90", isPopular: true },
    { id: 18, productId: 5, name: "+5ATM Water Resistance", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "39.90", salePrice: "79.90", isPopular: true },
  ],
};

export const upgradeRouter = createRouter({
  getByProduct: publicQuery
    .input(z.object({ productId: z.number() }))
    .query(async ({ input }) => {
      return UPGRADES_DATA[input.productId] ?? [];
    }),
});
