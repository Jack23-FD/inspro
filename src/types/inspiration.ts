export type InspirationCategoryId = string;

export type StoredCategoryId = string;

export interface CategoryOption {
  id: InspirationCategoryId;
  label: string;
}

export const DEFAULT_CATEGORIES: CategoryOption[] = [
  { id: "all", label: "All Inspirations" },
  { id: "portfolios", label: "Portfolios" },
  { id: "dashboards", label: "Dashboards" },
  { id: "landing-pages", label: "Landing Pages" },
  { id: "design-systems", label: "Design Systems" },
  { id: "animations", label: "Animations" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "components", label: "UI Components" },
];

export interface InspirationItem {
  id: string;
  purpose: string;
  gitRepoUrl: string;
  websiteUrl: string;
  category: StoredCategoryId;
  description: string;
  createdAt: string;
}

export type InspirationFormValues = Omit<InspirationItem, "id" | "createdAt">;

export function getCategoryLabel(
  categoryId: InspirationCategoryId,
  categories: CategoryOption[] = DEFAULT_CATEGORIES
): string {
  return (
    categories.find((category) => category.id === categoryId)?.label ??
    categoryId
  );
}
