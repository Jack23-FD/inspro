"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  CategoryOption,
  InspirationFormValues,
  InspirationItem,
  StoredCategoryId,
} from "@/types/inspiration";

interface InspirationModalProps {
  isOpen: boolean;
  editingItem: InspirationItem | null;
  categories: CategoryOption[];
  defaultCategory: StoredCategoryId;
  onClose: () => void;
  onSave: (values: InspirationFormValues, editingId?: string) => void;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

interface ModalFormProps {
  editingItem: InspirationItem | null;
  categories: CategoryOption[];
  defaultCategory: StoredCategoryId;
  onClose: () => void;
  onSave: (values: InspirationFormValues, editingId?: string) => void;
}

function InspirationModalForm({
  editingItem,
  categories,
  defaultCategory,
  onClose,
  onSave,
}: ModalFormProps) {
  const [purpose, setPurpose] = useState(editingItem?.purpose ?? "");
  const [gitRepoUrl, setGitRepoUrl] = useState(editingItem?.gitRepoUrl ?? "");
  const [websiteUrl, setWebsiteUrl] = useState(editingItem?.websiteUrl ?? "");
  const [category, setCategory] = useState<StoredCategoryId>(
    editingItem?.category ?? defaultCategory
  );
  const [description, setDescription] = useState(
    editingItem?.description ?? ""
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedPurpose = purpose.trim();
    const trimmedGit = gitRepoUrl.trim();
    const trimmedWeb = websiteUrl.trim();
    const trimmedDescription = description.trim();

    if (!trimmedPurpose) {
      setError("Please enter a purpose for this inspiration.");
      return;
    }
    if (!isValidHttpUrl(trimmedWeb)) {
      setError(
        "Please enter a valid Website URL (starting with http:// or https://)."
      );
      return;
    }
    if (!isValidHttpUrl(trimmedGit)) {
      setError(
        "Please enter a valid Git Repo URL (starting with http:// or https://)."
      );
      return;
    }
    if (!trimmedDescription) {
      setError("Please enter a short description.");
      return;
    }

    onSave(
      {
        purpose: trimmedPurpose,
        gitRepoUrl: trimmedGit,
        websiteUrl: trimmedWeb,
        category,
        description: trimmedDescription,
      },
      editingItem?.id
    );
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
      {error && (
        <div className="rounded-xl bg-[#FCEBEB] border border-[#C94A4A]/25 px-3.5 py-2.5 text-xs font-medium text-[#C94A4A]">
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="field-purpose"
          className="block text-xs font-semibold text-[#1F1D1B] mb-1.5"
        >
          1. Purpose
        </label>
        <input
          id="field-purpose"
          type="text"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="e.g., SaaS Pricing Grid or Developer Portfolio"
          className="skeuo-recessed w-full rounded-xl px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#736D65]/70 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="field-git"
            className="block text-xs font-semibold text-[#1F1D1B] mb-1.5"
          >
            2. Git Repo Link
          </label>
          <input
            id="field-git"
            type="url"
            value={gitRepoUrl}
            onChange={(e) => setGitRepoUrl(e.target.value)}
            placeholder="https://github.com/user/repo"
            className="skeuo-recessed w-full rounded-xl px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#736D65]/70 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30"
          />
        </div>

        <div>
          <label
            htmlFor="field-web"
            className="block text-xs font-semibold text-[#1F1D1B] mb-1.5"
          >
            3. Website URL
          </label>
          <input
            id="field-web"
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://example.com"
            className="skeuo-recessed w-full rounded-xl px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#736D65]/70 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="field-category"
          className="block text-xs font-semibold text-[#1F1D1B] mb-1.5"
        >
          4. Category
        </label>
        <select
          id="field-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as StoredCategoryId)}
          className="skeuo-recessed w-full rounded-xl px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30 cursor-pointer"
        >
          {categories.filter((cat) => cat.id !== "all").length === 0 ? (
            <option value="uncategorized">Uncategorized (create one via Category)</option>
          ) : (
            categories
              .filter((cat) => cat.id !== "all")
              .map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))
          )}
        </select>
      </div>

      <div>
        <label
          htmlFor="field-description"
          className="block text-xs font-semibold text-[#1F1D1B] mb-1.5"
        >
          5. Description
        </label>
        <textarea
          id="field-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the layout, tech stack, visual style, or what makes it inspiring..."
          className="skeuo-recessed w-full rounded-xl px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#736D65]/70 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30 resize-none"
        />
      </div>

      <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-black/[0.08]">
        <button
          type="button"
          onClick={onClose}
          className="skeuo-btn-light px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="skeuo-btn-dark px-5 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
        >
          {editingItem ? "Save Changes" : "Save Inspiration"}
        </button>
      </div>
    </form>
  );
}

export function InspirationModal({
  isOpen,
  editingItem,
  categories,
  defaultCategory,
  onClose,
  onSave,
}: InspirationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspiration-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1F1D1B]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg skeuo-shell p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/[0.08]">
          <div>
            <h2
              id="inspiration-modal-title"
              className="font-display text-xl text-[#1F1D1B]"
            >
              {editingItem ? "Edit Inspiration" : "Add Inspiration"}
            </h2>
            <p className="text-xs text-[#736D65] mt-0.5">
              Save a frontend reference with its repository and live URL.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="skeuo-btn-light h-8 w-8 flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <InspirationModalForm
          key={editingItem?.id ?? `new-${defaultCategory}`}
          editingItem={editingItem}
          categories={categories}
          defaultCategory={defaultCategory}
          onClose={onClose}
          onSave={onSave}
        />
      </div>
    </div>
  );
}
