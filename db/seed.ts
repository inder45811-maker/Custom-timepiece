import { getDb } from "../api/queries/connection";
import { eq } from "drizzle-orm";
import { categories, products, configOptions, reviews } from "./schema";

async function seed() {
  const db = getDb();
  console.log("Updating database with real watch images...");

  // Update config options with real extracted images
  // GMT CASE images
  const gmtCaseImages: Record<string, string> = {
    "brushed-silver": "/images/parts/gmt/asset_1.png",
    "rose-gold": "/images/parts/gmt/asset_2.png",
    "gold": "/images/parts/gmt/asset_3.png",
    "black-pvd": "/images/parts/gmt/asset_4.png",
  }
  for (const [value, image] of Object.entries(gmtCaseImages)) {
    await db.update(configOptions).set({ previewImage: image }).where(eq(configOptions.optionValue, value))
  }

  // GMT DIAL images
  const gmtDialImages: Record<string, string> = {
    "black-dot": "/images/parts/gmt/asset_5.png",
    "black-baton": "/images/parts/gmt/asset_6.png",
    "black-arabic": "/images/parts/gmt/asset_7.png",
    "black-gmt-red": "/images/parts/gmt/asset_8.png",
    "black-gmt-blue": "/images/parts/gmt/asset_9.png",
    "grey-dot": "/images/parts/gmt/asset_10.png",
    "grey-baton": "/images/parts/gmt/asset_11.png",
    "silver-dot": "/images/parts/gmt/asset_12.png",
    "silver-baton": "/images/parts/gmt/asset_13.png",
    "blue-dot": "/images/parts/gmt/asset_14.png",
    "blue-baton": "/images/parts/gmt/asset_15.png",
    "brown-dot": "/images/parts/gmt/asset_16.png",
    "brown-baton": "/images/parts/gmt/asset_17.png",
    "green-dot": "/images/parts/gmt/asset_18.png",
    "green-baton": "/images/parts/gmt/asset_19.png",
  }
  for (const [value, image] of Object.entries(gmtDialImages)) {
    await db.update(configOptions).set({ previewImage: image }).where(eq(configOptions.optionValue, value))
  }

  // DAY-DATE CASE images
  const ddCaseImages: Record<string, string> = {
    "silver-fluted": "/images/parts/asset_1.png",
    "gold-fluted": "/images/parts/asset_2.png",
    "rosegold-fluted": "/images/parts/asset_3.png",
    "silver-smooth": "/images/parts/asset_4.png",
    "gold-smooth": "/images/parts/asset_5.png",
    "rosegold-smooth": "/images/parts/asset_6.png",
    "silver-twotone": "/images/parts/asset_7.png",
    "gold-twotone": "/images/parts/asset_8.png",
    "rosegold-twotone": "/images/parts/asset_9.png",
    "rosegold-roman": "/images/parts/asset_10.png",
    "black-pvd": "/images/parts/asset_11.png",
  }
  for (const [value, image] of Object.entries(ddCaseImages)) {
    await db.update(configOptions).set({ previewImage: image }).where(eq(configOptions.optionValue, value))
  }

  // DAY-DATE BRACELET images
  const ddBraceletImages: Record<string, string> = {
    "president": "/images/parts/asset_12.png",
    "jubilee": "/images/parts/asset_13.png",
    "oyster": "/images/parts/asset_14.png",
  }
  for (const [value, image] of Object.entries(ddBraceletImages)) {
    await db.update(configOptions).set({ previewImage: image }).where(eq(configOptions.optionValue, value))
  }

  console.log("Config options updated with real extracted images from dhwatchmods.com!");
  console.log("- GMT CASE: 4 real watch case images")
  console.log("- GMT DIAL: 15 real dial images")
  console.log("- DAY-DATE CASE: 11 real case images")
  console.log("- DAY-DATE BRACELET: 3 real bracelet images")
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
