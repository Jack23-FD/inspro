"use client";

import {
  ExternalLink,
  FolderOpen,
  GitBranch,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import {
  CategoryOption,
  InspirationItem,
  getCategoryLabel,
} from "@/types/inspiration";

interface InspirationTableProps {
  items: InspirationItem[];
  categories: CategoryOption[];
  onEdit: (item: InspirationItem) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

function formatHostname(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function InspirationTable({
  items,
  categories,
  onEdit,
  onDelete,
  onAddNew,
  hasActiveFilters,
  onClearFilters,
}: InspirationTableProps) {
  if (items.length === 0) {
    return (
      <div className="skeuo-recessed rounded-[var(--radius-card)] p-10 text-center flex flex-col items-center justify-center gap-3">
        <div className="h-12 w-12 rounded-full bg-[#FAF9F6] border border-black/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_10px_rgba(31,29,27,0.06)] flex items-center justify-center text-[#736D65]">
          <FolderOpen className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-lg text-[#1F1D1B]">
            No inspirations found
          </h3>
          <p className="text-sm text-[#736D65] mt-1 max-w-md">
            {hasActiveFilters
              ? "No saved entries match your current category or search query."
              : "Start building your frontend inspiration vault by adding your first reference."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="skeuo-btn-light px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Show All Categories
            </button>
          )}
          <button
            type="button"
            onClick={onAddNew}
            className="skeuo-btn-dark px-4 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Inspiration</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="skeuo-recessed rounded-[var(--radius-card)] p-3 sm:p-4">
      {/* Desktop Table View (xl+) */}
      <div className="hidden xl:block">
        <table className="w-full table-fixed border-separate border-spacing-y-2.5 text-center">
          <thead>
            <tr className="font-display text-sm uppercase tracking-wider text-[#1F1D1B]">
              <th className="w-[22%] px-4 py-1.5 font-normal whitespace-nowrap">
                Purpose
              </th>
              <th className="w-[17%] px-4 py-1.5 font-normal whitespace-nowrap">
                Website URL
              </th>
              <th className="w-[13%] px-4 py-1.5 font-normal whitespace-nowrap">
                Git Repo
              </th>
              <th className="w-[34%] px-4 py-1.5 font-normal whitespace-nowrap">
                Description
              </th>
              <th className="w-[14%] px-4 py-1.5 font-normal whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="group">
                <td className="bg-[#FAF9F6] group-hover:bg-white rounded-l-[var(--radius-card)] border-y border-l border-black/[0.07] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(31,29,27,0.04)] align-middle">
                  <span className="font-semibold text-sm text-[#1F1D1B] block">
                    {item.purpose}
                  </span>
                </td>

                <td className="bg-[#FAF9F6] group-hover:bg-white border-y border-black/[0.07] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(31,29,27,0.04)] align-middle whitespace-nowrap">
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#1F1D1B] underline decoration-[#736D65]/40 underline-offset-4 hover:decoration-[#1F1D1B]"
                  >
                    <span>{formatHostname(item.websiteUrl)}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#736D65]" />
                  </a>
                </td>

                <td className="bg-[#FAF9F6] group-hover:bg-white border-y border-black/[0.07] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(31,29,27,0.04)] align-middle whitespace-nowrap">
                  <a
                    href={item.gitRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="skeuo-btn-light inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-medium"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[#736D65]" />
                    <span>GitHub</span>
                  </a>
                </td>

                <td className="bg-[#FAF9F6] group-hover:bg-white border-y border-black/[0.07] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(31,29,27,0.04)] align-middle">
                  <p className="text-xs leading-relaxed text-[#736D65] line-clamp-3 mx-auto">
                    {item.description}
                  </p>
                </td>

                <td className="bg-[#FAF9F6] group-hover:bg-white rounded-r-[var(--radius-card)] border-y border-r border-black/[0.07] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(31,29,27,0.04)] align-middle text-center whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      aria-label={`Edit ${item.purpose}`}
                      className="skeuo-btn-light h-8 w-8 inline-flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Delete ${item.purpose}`}
                      className="skeuo-btn-light h-8 w-8 inline-flex items-center justify-center text-[#736D65] hover:text-[#C94A4A] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Card Grid View (< xl) */}
      <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {items.map((item) => (
          <article key={item.id} className="skeuo-card p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-semibold text-sm text-[#1F1D1B]">
                  {item.purpose}
                </h3>
                <span className="inline-block mt-1.5 rounded-[var(--radius-badge)] bg-[#ECE9E3] border border-black/10 px-2.5 py-0.5 text-[11px] font-medium text-[#1F1D1B]">
                  {getCategoryLabel(item.category, categories)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  aria-label={`Edit ${item.purpose}`}
                  className="skeuo-btn-light h-8 w-8 inline-flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  aria-label={`Delete ${item.purpose}`}
                  className="skeuo-btn-light h-8 w-8 inline-flex items-center justify-center text-[#736D65] hover:text-[#C94A4A]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#736D65]">
              {item.description}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-black/[0.06]">
              <a
                href={item.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="skeuo-btn-dark inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
              >
                <span>{formatHostname(item.websiteUrl)}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={item.gitRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="skeuo-btn-light inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
              >
                <GitBranch className="h-3 w-3 text-[#736D65]" />
                <span>Git Repo</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
