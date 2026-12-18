"use client";

import { FolderPlus, Layers, Menu, Plus } from "lucide-react";

interface TopBarProps {
  onAddClick: () => void;
  onCreateCategoryClick: () => void;
  onToggleSidebar: () => void;
}

export function TopBar({
  onAddClick,
  onCreateCategoryClick,
  onToggleSidebar,
}: TopBarProps) {
  return (
    <header className="skeuo-dark-bar rounded-[var(--radius-card)] px-3.5 py-2.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Open category sidebar"
          className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3A332F] text-[#F7F5F2] border border-white/10 shadow-inner active:translate-y-px cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <Layers className="h-6 w-6 shrink-0 text-white" />
          <div className="min-w-0">
            <span className="font-display text-lg sm:text-xl text-[#F7F5F2] tracking-wider block leading-none">
              INSPRO
            </span>
            <span className="hidden sm:block text-[11px] text-[#B8B1A8] mt-0.5 truncate">
              Frontend Inspiration Vault
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onCreateCategoryClick}
          className="rounded-[var(--radius-control)] bg-gradient-to-b from-[#453D38] to-[#332C28] hover:from-[#504741] hover:to-[#3A332F] text-[#F7F5F2] border border-white/15 px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_3px_8px_rgba(0,0,0,0.28)] active:translate-y-px transition-all"
        >
          <FolderPlus className="h-4 w-4 shrink-0" />
          <span>Category</span>
        </button>

        <button
          type="button"
          onClick={onAddClick}
          className="skeuo-btn-light px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Add Inspiration</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
}
