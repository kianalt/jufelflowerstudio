export type CategoryId = "bouquet" | "box" | "glass";

export const categoryIds: CategoryId[] = ["bouquet", "box", "glass"];

export const categoryAssets: Partial<Record<CategoryId, string>> = {
  box: "/assets/cat-box.jpeg",
  glass: "/assets/cat-glass.jpeg",
};

export const productIds = ["prod-1", "prod-2", "prod-3", "prod-4"] as const;

export const productCategories: Record<(typeof productIds)[number], CategoryId> = {
  "prod-1": "bouquet",
  "prod-2": "bouquet",
  "prod-3": "box",
  "prod-4": "glass",
};

export const eventIds = ["ev-1", "ev-2", "ev-3", "ev-4", "ev-5", "ev-6"] as const;
