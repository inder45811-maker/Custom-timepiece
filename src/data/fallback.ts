// Fallback data for when the backend API is not available (static deployment)

export const fallbackCategories = [
  { id: 1, name: "GMT Mods", slug: "gmt-mods", description: "Dual time zone watches", image: "/images/collection-gmt.jpg", sortOrder: 1 },
  { id: 2, name: "SeikoJust Mods", slug: "seikojust-mods", description: "Classic dress watches", image: "/images/collection-seikojust.jpg", sortOrder: 2 },
  { id: 3, name: "Seitona Mods", slug: "seitona-mods", description: "Chronograph watches", image: "/images/collection-seitona.jpg", sortOrder: 3 },
  { id: 4, name: "Nautiko Mods", slug: "nautiko-mods", description: "Dive watches", image: "/images/collection-nautiko.jpg", sortOrder: 4 },
  { id: 5, name: "SeikoDweller Mods", slug: "seikodweller-mods", description: "Tool watches", image: "/images/collection-dweller.jpg", sortOrder: 5 },
  { id: 6, name: "Santeiko Mods", slug: "santeiko-mods", description: "Dress watches", image: "/images/collection-santeiko.jpg", sortOrder: 6 },
  { id: 7, name: "Day-Date Mods", slug: "daydate-mods", description: "Presidential style", image: "/images/collection-daydate.jpg", sortOrder: 7 },
  { id: 8, name: "Oak Mods", slug: "oak-mods", description: "Sports watches", image: "/images/collection-oak.jpg", sortOrder: 8 },
]

export const fallbackProducts = [
  { id: 1, name: "DAY-DATE CONFIGURATOR", slug: "daydate-configurator", shortDescription: "Presidential style configurator", basePrice: "315.00", salePrice: "409.50", image: "/images/config-daydate.jpg", rating: "4.8", reviewCount: 12, inStock: true, isBestseller: false, isNew: false, categoryId: 7, modelType: "daydate" },
  { id: 2, name: "SEIKOJUST CONFIGURATOR", slug: "seikojust-configurator", shortDescription: "Classic dress watch configurator", basePrice: "299.00", salePrice: "388.70", image: "/images/config-seikojust2.jpg", rating: "4.9", reviewCount: 18, inStock: true, isBestseller: false, isNew: false, categoryId: 2, modelType: "seikojust" },
  { id: 3, name: "GMT CONFIGURATOR", slug: "gmt-configurator", shortDescription: "Dual time zone configurator", basePrice: "299.00", salePrice: "388.70", image: "/images/config-gmt2.jpg", rating: "4.9", reviewCount: 24, inStock: true, isBestseller: true, isNew: false, categoryId: 1, modelType: "gmt" },
  { id: 4, name: "SEITONA CONFIGURATOR", slug: "seitona-configurator", shortDescription: "Chronograph configurator", basePrice: "299.00", salePrice: "388.70", image: "/images/config-seitona.jpg", rating: "4.7", reviewCount: 15, inStock: true, isBestseller: false, isNew: false, categoryId: 3, modelType: "seitona" },
  { id: 5, name: "OAK CONFIGURATOR", slug: "oak-configurator", shortDescription: "Luxury sports configurator", basePrice: "329.00", salePrice: "427.70", image: "/images/config-oak.jpg", rating: "4.8", reviewCount: 10, inStock: true, isBestseller: false, isNew: true, categoryId: 8, modelType: "oak" },
]

export const fallbackBestSellers = [
  { id: 6, name: "Seamaster Mod - 007 Edition", slug: "seamaster-007", shortDescription: "Diver watch with wave dial", basePrice: "299.00", salePrice: "349.00", image: "/images/product-seamaster.jpg", rating: "4.9", reviewCount: 32, inStock: false, isBestseller: true, isNew: false, categoryId: 4 },
  { id: 7, name: "GMT Mod - Bruce Wayne Edition", slug: "gmt-bruce-wayne", shortDescription: "All-black stealth GMT", basePrice: "299.00", salePrice: "349.00", image: "/images/product-gmt-bruce.jpg", rating: "4.9", reviewCount: 18, inStock: true, isBestseller: true, isNew: false, categoryId: 1 },
  { id: 8, name: "SeikoJust Mod - Roman Grey", slug: "seikojust-roman-grey", shortDescription: "Grey dial dress watch", basePrice: "279.00", salePrice: "299.00", image: "/images/product-seikojust-grey.jpg", rating: "4.8", reviewCount: 14, inStock: true, isBestseller: true, isNew: false, categoryId: 2 },
  { id: 9, name: "Seitona Mod Rose Gold - Oysterflex Chocolate", slug: "seitona-rose-gold-chocolate", shortDescription: "Rose gold chronograph", basePrice: "299.00", salePrice: "329.00", image: "/images/product-seitona-choco.jpg", rating: "4.9", reviewCount: 8, inStock: true, isBestseller: true, isNew: false, categoryId: 3 },
  { id: 10, name: "SeikoJust Mod - Olive Green Arabic", slug: "seikojust-olive-green", shortDescription: "Olive green dial dress watch", basePrice: "279.00", salePrice: "299.00", image: "/images/collection-dweller.jpg", rating: "4.7", reviewCount: 9, inStock: false, isBestseller: true, isNew: false, categoryId: 2 },
  { id: 11, name: "GMT Mod - Batman Edition", slug: "gmt-batman", shortDescription: "Black and blue GMT", basePrice: "299.00", salePrice: "349.00", image: "/images/collection-gmt.jpg", rating: "4.9", reviewCount: 22, inStock: true, isBestseller: true, isNew: false, categoryId: 1 },
]

export const fallbackReviews = [
  { id: 1, productId: 7, userName: "James R.", rating: 5, comment: "This watch IS stunning — will be back. Customer service was great!", isVerified: true },
  { id: 2, productId: 7, userName: "Ryan Stephens", rating: 5, comment: "Turned out better than expected will be buying again", isVerified: true },
  { id: 3, productId: 7, userName: "Antonio P.", rating: 5, comment: "Very happy with my purchase. Fantastic quality and fast delivery!", isVerified: true },
  { id: 4, productId: 8, userName: "David K.", rating: 5, comment: "Awesome watch, really impressed by the quality. 5 star service!", isVerified: true },
  { id: 5, productId: 8, userName: "Andrew M.", rating: 5, comment: "Quality of this watch is unbelievable. Really fast turnaround.", isVerified: true },
  { id: 6, productId: 9, userName: "Sam T.", rating: 4, comment: "Absolutely amazing time piece. Will definitely buy another!", isVerified: true },
]

export const fallbackUpgrades = [
  { id: 1, productId: 1, name: "Premium Rotor x1", subtitle: "Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_rotor.png" },
  { id: 2, productId: 1, name: "1 Year Warranty Extension x1", subtitle: "", description: "Extend warranty from 1 to 2 years", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_warranty.png" },
  { id: 3, productId: 1, name: "'+5ATM Extra Water Resistance x1", subtitle: "", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "59.90", salePrice: null, isPopular: true, image: "/images/moddy/real_water.png" },
]

// Per-product upgrade mappings
export const productUpgrades: Record<number, typeof fallbackUpgrades> = {
  1: fallbackUpgrades,
  2: [
    { id: 4, productId: 2, name: "Premium Rotor x1", subtitle: "Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_rotor.png" },
    { id: 5, productId: 2, name: "1 Year Warranty Extension x1", subtitle: "", description: "Extend warranty from 1 to 2 years", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_warranty.png" },
    { id: 6, productId: 2, name: "'+5ATM Extra Water Resistance x1", subtitle: "", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "59.90", salePrice: null, isPopular: true, image: "/images/moddy/real_water.png" },
  ],
  3: [
    { id: 7, productId: 3, name: "Premium Rotor x1", subtitle: "Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_rotor.png" },
    { id: 8, productId: 3, name: "1 Year Warranty Extension x1", subtitle: "", description: "Extend warranty from 1 to 2 years", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_warranty.png" },
    { id: 9, productId: 3, name: "'+5ATM Extra Water Resistance x1", subtitle: "", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "59.90", salePrice: null, isPopular: true, image: "/images/moddy/real_water.png" },
  ],
  4: [
    { id: 10, productId: 4, name: "Premium Rotor x1", subtitle: "Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_rotor.png" },
    { id: 11, productId: 4, name: "1 Year Warranty Extension x1", subtitle: "", description: "Extend warranty from 1 to 2 years", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_warranty.png" },
    { id: 12, productId: 4, name: "'+5ATM Extra Water Resistance x1", subtitle: "", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "59.90", salePrice: null, isPopular: true, image: "/images/moddy/real_water.png" },
  ],
  5: [
    { id: 13, productId: 5, name: "Premium Rotor x1", subtitle: "Gold", description: "Gold-plated automatic rotor with custom engraving", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_rotor.png" },
    { id: 14, productId: 5, name: "1 Year Warranty Extension x1", subtitle: "", description: "Extend warranty from 1 to 2 years", basePrice: "29.90", salePrice: "59.90", isPopular: true, image: "/images/moddy/real_warranty.png" },
    { id: 15, productId: 5, name: "'+5ATM Extra Water Resistance x1", subtitle: "", description: "Upgrade to 15ATM (150m) water resistance", basePrice: "59.90", salePrice: null, isPopular: true, image: "/images/moddy/real_water.png" },
  ],
}
