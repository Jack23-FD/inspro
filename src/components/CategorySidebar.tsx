"use client";

import {
  Briefcase,
  Component,
  FolderKanban,
  LayoutDashboard,
  Palette,
  Rocket,
  ShoppingBag,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { CategoryOption, InspirationCategoryId } from "@/types/inspiration";

interface CategorySidebarProps {
  categories: CategoryOption[];
  selectedCategory: InspirationCategoryId;
  categoryCounts: Record<string, number>;
  onSelectCategory: (category: InspirationCategoryId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const CATEGORY_ICONS: Record<string, typeof FolderKanban> = {
  all: FolderKanban,
  portfolios: Briefcase,
  dashboards: LayoutDashboard,
  "landing-pages": Rocket,
  "design-systems": Palette,
  animations: Sparkles,
  ecommerce: ShoppingBag,
  components: Component,
};

export function CategorySidebar({
  categories,
  selectedCategory,
  categoryCounts,
  onSelectCategory,
  isOpenMobile,
  onCloseMobile,
}: CategorySidebarProps) {
  const handleSelect = (category: InspirationCategoryId) => {
    onSelectCategory(category);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="skeuo-recessed rounded-[var(--radius-card)] p-3 flex flex-col gap-1.5 h-full">
      <div className="flex items-center justify-between px-2.5 pt-1 pb-2">
        <h2 className="font-display text-sm uppercase tracking-wider text-[#1F1D1B]">
          Categories
        </h2>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close category sidebar"
          className="lg:hidden flex h-7 w-7 items-center justify-center rounded-full text-[#736D65] hover:text-[#1F1D1B] hover:bg-black/5"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Inspiration categories" className="flex flex-col gap-1.5">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Tag;
          const isActive = selectedCategory === category.id;
          const count = categoryCounts[category.id] ?? 0;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleSelect(category.id)}
              aria-current={isActive ? "page" : undefined}
              className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[var(--radius-control)] text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "skeuo-btn-dark text-[#F7F5F2]"
                  : "text-[#1F1D1B] hover:bg-[#FAF9F6]/70 active:translate-y-px"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[#F7F5F2]" : "text-[#736D65]"
                  }`}
                />
                <span className="truncate">{category.label}</span>
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-[var(--radius-badge)] tabular-nums shrink-0 ${
                  isActive
                    ? "bg-white/15 text-[#F7F5F2]"
                    : "bg-[#FAF9F6] text-[#736D65] border border-black/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1F1D1B]/45 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-[#F4F2EE] p-4 shadow-2xl h-full overflow-y-auto">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
