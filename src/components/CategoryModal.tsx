"use client";

import { useEffect, useState } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { CategoryOption } from "@/types/inspiration";

interface CategoryModalProps {
  isOpen: boolean;
  categories: CategoryOption[];
  onClose: () => void;
  onCreate: (label: string) => void;
  onRename: (id: string, label: string) => void;
  onDelete: (id: string) => void;
}

export function CategoryModal({
  isOpen,
  categories,
  onClose,
  onCreate,
  onRename,
  onDelete,
}: CategoryModalProps) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingLabel, setEditingLabel] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const editableCategories = categories.filter((cat) => cat.id !== "all");

  const handleClose = () => {
    setNewName("");
    setEditingId(null);
    setEditingLabel("");
    setError(null);
    onClose();
  };

  const handleCreateSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = newName.trim();

    if (!trimmed) {
      setError("Please enter a category name.");
      return;
    }

    const duplicate = categories.some(
      (cat) => cat.label.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setError("That category already exists.");
      return;
    }

    onCreate(trimmed);
    setNewName("");
    setError(null);
  };

  const handleStartEdit = (category: CategoryOption) => {
    setEditingId(category.id);
    setEditingLabel(category.label);
    setError(null);
  };

  const handleSaveEdit = (id: string) => {
    const trimmed = editingLabel.trim();
    if (!trimmed) {
      setError("Category name cannot be empty.");
      return;
    }

    const duplicate = categories.some(
      (cat) =>
        cat.id !== id && cat.label.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setError("That category name already exists.");
      return;
    }

    onRename(id, trimmed);
    setEditingId(null);
    setEditingLabel("");
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1F1D1B]/50 backdrop-blur-[2px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md skeuo-shell p-5 sm:p-6 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/[0.08]">
          <div>
            <h2
              id="category-modal-title"
              className="font-display text-xl text-[#1F1D1B]"
            >
              Categories
            </h2>
            <p className="text-xs text-[#736D65] mt-0.5">
              Create, rename, or remove categories.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="skeuo-btn-light h-8 w-8 flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleCreateSubmit} className="mt-4 flex flex-col gap-3">
          {error && (
            <div className="rounded-[var(--radius-control)] bg-[#FCEBEB] border border-[#C94A4A]/25 px-3.5 py-2.5 text-xs font-medium text-[#C94A4A]">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="field-category-name"
              className="block text-xs text-[#1F1D1B] mb-1.5"
            >
              Create New Category
            </label>
            <div className="flex items-center gap-2">
              <input
                id="field-category-name"
                type="text"
                autoFocus
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., 3D & WebGL"
                className="skeuo-recessed flex-1 min-w-0 rounded-[var(--radius-control)] px-3.5 py-2 text-sm text-[#1F1D1B] placeholder:text-[#736D65]/70 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30"
              />
              <button
                type="submit"
                className="skeuo-btn-dark px-3.5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Create</span>
              </button>
            </div>
          </div>
        </form>

        <div className="mt-5 pt-4 border-t border-black/[0.08] flex-1 min-h-0 flex flex-col">
          <span className="text-xs text-[#736D65] mb-2.5 block">
            Manage Existing Categories ({editableCategories.length})
          </span>

          <div className="skeuo-recessed rounded-[var(--radius-card)] p-2.5 overflow-y-auto flex flex-col gap-2 max-h-60">
            {editableCategories.map((category) => {
              const isEditing = editingId === category.id;

              return (
                <div
                  key={category.id}
                  className="skeuo-card rounded-[var(--radius-control)] px-3 py-2 flex items-center justify-between gap-2"
                >
                  {isEditing ? (
                    <>
                      <input
                        type="text"
                        value={editingLabel}
                        autoFocus
                        onChange={(e) => {
                          setEditingLabel(e.target.value);
                          if (error) setError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSaveEdit(category.id);
                          }
                        }}
                        aria-label={`Rename ${category.label}`}
                        className="skeuo-recessed flex-1 min-w-0 rounded-[var(--radius-badge)] px-2.5 py-1 text-xs sm:text-sm text-[#1F1D1B] focus:outline-none focus:ring-2 focus:ring-[#2C2623]/30"
                      />
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(category.id)}
                          aria-label="Save category name"
                          className="skeuo-btn-dark h-7 w-7 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setError(null);
                          }}
                          aria-label="Cancel rename"
                          className="skeuo-btn-light h-7 w-7 inline-flex items-center justify-center text-[#736D65] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-xs sm:text-sm text-[#1F1D1B] truncate">
                        {category.label}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(category)}
                          aria-label={`Edit ${category.label}`}
                          className="skeuo-btn-light h-7 w-7 inline-flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(category.id)}
                          aria-label={`Delete ${category.label}`}
                          className="skeuo-btn-light h-7 w-7 inline-flex items-center justify-center text-[#736D65] hover:text-[#C94A4A] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
