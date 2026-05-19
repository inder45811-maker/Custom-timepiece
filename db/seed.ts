import { getDb } from "../api/queries/connection";
import { products, upgrades } from "./schema";
import { eq } from "drizzle-orm";

async function seed() {
  const db = getDb();
  console.log("Updating products with new moddys-watches.com style images...");

  // Update configurator products with new images
  const updates = [
    { slug: "seitona-configurator", image: "/images/config-seitona.jpg" },
    { slug: "gmt-configurator", image: "/images/config-gmt2.jpg" },
    { slug: "seikojust-configurator", image: "/images/config-seikojust2.jpg" },
    { slug: "daydate-configurator", image: "/images/config-daydate.jpg" },
    { slug: "oak-configurator", image: "/images/config-oak.jpg" },
    { slug: "seikomariner-configurator", image: "/images/config-seikomariner.jpg" },
    { slug: "nautiko-configurator", image: "/images/config-nautiko.jpg" },
  ];

  for (const u of updates) {
    await db.update(products).set({ image: u.image }).where(eq(products.slug, u.slug));
  }

  // Insert Seikomariner and Nautiko products if they don't exist
  const existingSeikomariner = await db.select().from(products).where(eq(products.slug, "seikomariner-configurator"));
  if (!existingSeikomariner.length) {
    await db.insert(products).values({
      name: "SEIKOMARINER CONFIGURATOR",
      slug: "seikomariner-configurator",
      description: "Build your own dive watch with submariner styling. Unidirectional rotating bezel, luminous markers, and robust construction for underwater adventures.",
      shortDescription: "Dive watch configurator",
      basePrice: "299.00",
      image: "/images/config-seikomariner.jpg",
      categoryId: 4,
      modelType: "seikomariner",
      rating: "4.8",
      reviewCount: 20,
      inStock: true,
      specifications: JSON.stringify({ movement: "Seiko NH35", caseSize: "40mm", waterResistance: "200m", crystal: "Sapphire" }),
    });
  }

  const existingNautiko = await db.select().from(products).where(eq(products.slug, "nautiko-configurator"));
  if (!existingNautiko.length) {
    await db.insert(products).values({
      name: "NAUTIKO CONFIGURATOR",
      slug: "nautiko-configurator",
      description: "Create a nautical luxury sports watch with integrated bracelet and striped dial. The perfect blend of sportiness and elegance.",
      shortDescription: "Nautical sports configurator",
      basePrice: "329.00",
      image: "/images/config-nautiko.jpg",
      categoryId: 4,
      modelType: "nautiko",
      rating: "4.9",
      reviewCount: 16,
      inStock: true,
      specifications: JSON.stringify({ movement: "Seiko NH35", caseSize: "40mm", waterResistance: "100m", crystal: "Sapphire" }),
    });
  }

  // Seed upgrades for configurator products
  console.log("Seeding upgrades...");
  
  // Get product IDs
  const allProducts = await db.select({ id: products.id, slug: products.slug }).from(products);
  
  for (const p of allProducts) {
    if (!p.slug.endsWith("-configurator")) continue;
    
    // Check if upgrades already exist for this product
    const existing = await db.select().from(upgrades).where(eq(upgrades.productId, p.id));
    if (existing.length > 0) continue;
    
    await db.insert(upgrades).values([
      {
        productId: p.id,
        name: "Premium Rotor x1 - Gold",
        description: "Gold-plated automatic rotor with custom engraving visible through the caseback",
        basePrice: "29.90",
        salePrice: "59.90",
        isPopular: true,
      },
      {
        productId: p.id,
        name: "Warranty Extension",
        description: "Extend your warranty from 1 year to 2 years. Covers all manufacturing defects and movement issues.",
        basePrice: "19.90",
        salePrice: "39.90",
        isPopular: true,
      },
      {
        productId: p.id,
        name: "+5ATM Water Resistance",
        description: "Upgrade water resistance from 10ATM to 15ATM (150m). Additional pressure testing and gasket sealing.",
        basePrice: "39.90",
        salePrice: "79.90",
        isPopular: true,
      },
      {
        productId: p.id,
        name: "Sapphire Crystal AR Coating",
        description: "Anti-reflective coating on the underside of the sapphire crystal for better legibility.",
        basePrice: "14.90",
        salePrice: "29.90",
        isPopular: false,
      },
      {
        productId: p.id,
        name: "Custom Caseback Engraving",
        description: "Personalize your caseback with custom text or initials (max 20 characters).",
        basePrice: "9.90",
        salePrice: "19.90",
        isPopular: false,
      },
    ]);
  }

  console.log("Done! Updated products with new images and seeded upgrades.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
