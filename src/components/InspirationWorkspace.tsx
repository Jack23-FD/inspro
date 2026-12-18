"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Search, X } from "lucide-react";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  createFirestoreCategory,
  createFirestoreInspiration,
  deleteFirestoreCategory,
  deleteFirestoreInspiration,
  renameFirestoreCategory,
  subscribeCategories,
  subscribeInspirations,
  updateFirestoreInspiration,
} from "@/lib/firestoreService";
import {
  CategoryOption,
  DEFAULT_CATEGORIES,
  InspirationCategoryId,
  InspirationFormValues,
  InspirationItem,
  StoredCategoryId,
  getCategoryLabel,
} from "@/types/inspiration";
import { CategoryModal } from "./CategoryModal";
import { CategorySidebar } from "./CategorySidebar";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { InspirationModal } from "./InspirationModal";
import { InspirationTable } from "./InspirationTable";
import { TopBar } from "./TopBar";

const ITEMS_STORAGE_KEY = "inspro_inspirations_v1";
const LEGACY_CATEGORIES_KEY = "inspro_categories_v1";
const CATEGORIES_STORAGE_KEY = "inspro_categories_v2";
const STORAGE_EVENT = "inspro-storage-change";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getStorageValue(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

function writeJsonToStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function slugifyCategory(label: string): string {
  const base = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `cat-${Date.now()}`;
}

export function InspirationWorkspace() {
  const firebaseEnabled = isFirebaseConfigured();

  const rawStoredItems = useSyncExternalStore(
    subscribeToStorage,
    () => getStorageValue(ITEMS_STORAGE_KEY),
    getServerSnapshot
  );

  const rawStoredCategoriesV2 = useSyncExternalStore(
    subscribeToStorage,
    () => getStorageValue(CATEGORIES_STORAGE_KEY),
    getServerSnapshot
  );

  const rawLegacyCategoriesV1 = useSyncExternalStore(
    subscribeToStorage,
    () => getStorageValue(LEGACY_CATEGORIES_KEY),
    getServerSnapshot
  );

  const [firestoreItems, setFirestoreItems] = useState<InspirationItem[]>([]);
  const [firestoreCategories, setFirestoreCategories] = useState<
    CategoryOption[]
  >([]);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  useEffect(() => {
    if (!firebaseEnabled) return;

    let isMounted = true;

    const unsubItems = subscribeInspirations(
      (nextItems) => {
        if (isMounted) {
          setFirestoreItems(nextItems);
          setFirebaseError(null);
        }
      },
      (err) => {
        if (isMounted) setFirebaseError(err.message);
      }
    );

    const unsubCats = subscribeCategories(
      (nextCats) => {
        if (isMounted) {
          setFirestoreCategories(nextCats);
          setFirebaseError(null);
        }
      },
      (err) => {
        if (isMounted) setFirebaseError(err.message);
      }
    );

    return () => {
      isMounted = false;
      unsubItems();
      unsubCats();
    };
  }, [firebaseEnabled]);

  const localItems = useMemo<InspirationItem[]>(() => {
    if (!rawStoredItems) return [];
    try {
      const parsed = JSON.parse(rawStoredItems);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawStoredItems]);

  const localEditableCategories = useMemo<CategoryOption[]>(() => {
    if (rawStoredCategoriesV2) {
      try {
        const parsed = JSON.parse(rawStoredCategoriesV2);
        if (Array.isArray(parsed)) {
          return parsed.filter((cat) => cat?.id && cat.id !== "all");
        }
      } catch {
        // Fallback below
      }
    }

    if (!rawLegacyCategoriesV1) return [];

    try {
      const parsedLegacy = JSON.parse(rawLegacyCategoriesV1);
      if (!Array.isArray(parsedLegacy)) return [];
      return parsedLegacy.filter((cat) => cat?.id && cat.id !== "all");
    } catch {
      return [];
    }
  }, [rawStoredCategoriesV2, rawLegacyCategoriesV1]);

  const items = firebaseEnabled ? firestoreItems : localItems;
  const editableCategories = firebaseEnabled
    ? firestoreCategories
    : localEditableCategories;

  const categories = useMemo<CategoryOption[]>(() => {
    const allOption = DEFAULT_CATEGORIES[0];
    return [allOption, ...editableCategories];
  }, [editableCategories]);

  const [selectedCategory, setSelectedCategory] =
    useState<InspirationCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InspirationItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<InspirationItem | null>(
    null
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of categories) {
      counts[cat.id] = 0;
    }
    counts.all = items.length;
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items, categories]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.purpose.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.websiteUrl.toLowerCase().includes(query) ||
        item.gitRepoUrl.toLowerCase().includes(query)
      );
    });
  }, [items, selectedCategory, searchQuery]);

  const activeCategoryLabel = getCategoryLabel(selectedCategory, categories);
  const defaultModalCategory: StoredCategoryId =
    selectedCategory === "all"
      ? editableCategories[0]?.id ?? "uncategorized"
      : selectedCategory;

  const handleOpenAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: InspirationItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSave = (values: InspirationFormValues, editingId?: string) => {
    if (firebaseEnabled) {
      const action = editingId
        ? updateFirestoreInspiration(editingId, values)
        : createFirestoreInspiration(values);
      action.catch((err) => {
        setFirebaseError(
          err instanceof Error ? err.message : "Failed to save inspiration."
        );
      });
      return;
    }

    if (editingId) {
      const updated = localItems.map((item) =>
        item.id === editingId ? { ...item, ...values } : item
      );
      writeJsonToStorage(ITEMS_STORAGE_KEY, updated);
      return;
    }

    const newItem: InspirationItem = {
      id: `insp-${Date.now()}`,
      ...values,
      createdAt: new Date().toISOString(),
    };
    writeJsonToStorage(ITEMS_STORAGE_KEY, [newItem, ...localItems]);
  };

  const handleRequestDelete = (id: string) => {
    const target = items.find((item) => item.id === id) ?? null;
    setDeletingItem(target);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    if (firebaseEnabled) {
      deleteFirestoreInspiration(deletingItem.id).catch((err) => {
        setFirebaseError(
          err instanceof Error ? err.message : "Failed to delete inspiration."
        );
      });
      setDeletingItem(null);
      return;
    }

    writeJsonToStorage(
      ITEMS_STORAGE_KEY,
      localItems.filter((item) => item.id !== deletingItem.id)
    );
    setDeletingItem(null);
  };

  const handleCreateCategory = (label: string) => {
    let id = slugifyCategory(label);
    const existingIds = new Set(categories.map((cat) => cat.id));
    if (existingIds.has(id)) {
      id = `${id}-${Date.now()}`;
    }

    if (firebaseEnabled) {
      createFirestoreCategory(id, label, editableCategories.length)
        .then(() => setSelectedCategory(id))
        .catch((err) => {
          setFirebaseError(
            err instanceof Error ? err.message : "Failed to create category."
          );
        });
      return;
    }

    const nextCategories = [...localEditableCategories, { id, label }];
    writeJsonToStorage(CATEGORIES_STORAGE_KEY, nextCategories);
    setSelectedCategory(id);
  };

  const handleRenameCategory = (id: string, label: string) => {
    if (firebaseEnabled) {
      renameFirestoreCategory(id, label).catch((err) => {
        setFirebaseError(
          err instanceof Error ? err.message : "Failed to rename category."
        );
      });
      return;
    }

    const updated = localEditableCategories.map((cat) =>
      cat.id === id ? { ...cat, label } : cat
    );
    writeJsonToStorage(CATEGORIES_STORAGE_KEY, updated);
  };

  const handleDeleteCategory = (id: string) => {
    if (firebaseEnabled) {
      deleteFirestoreCategory(id)
        .then(() => {
          if (selectedCategory === id) {
            setSelectedCategory("all");
          }
        })
        .catch((err) => {
          setFirebaseError(
            err instanceof Error ? err.message : "Failed to delete category."
          );
        });
      return;
    }

    const nextCategories = localEditableCategories.filter((cat) => cat.id !== id);
    writeJsonToStorage(CATEGORIES_STORAGE_KEY, nextCategories);
    if (selectedCategory === id) {
      setSelectedCategory("all");
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen w-full px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col gap-4 sm:gap-5">
        <TopBar
          onAddClick={handleOpenAdd}
          onCreateCategoryClick={() => setIsCategoryModalOpen(true)}
          onToggleSidebar={() => setIsSidebarOpenMobile(true)}
        />

        <main className="skeuo-shell p-4 sm:p-6 flex flex-col lg:flex-row gap-5">
          <CategorySidebar
            categories={categories}
            selectedCategory={selectedCategory}
            categoryCounts={categoryCounts}
            onSelectCategory={setSelectedCategory}
            isOpenMobile={isSidebarOpenMobile}
            onCloseMobile={() => setIsSidebarOpenMobile(false)}
          />

          <section className="flex-1 min-w-0 flex flex-col gap-5">
            {firebaseError && (
              <div className="rounded-[var(--radius-control)] bg-[#FCEBEB] border border-[#C94A4A]/25 px-4 py-2.5 text-xs text-[#C94A4A]">
                Firebase sync error: {firebaseError}
              </div>
            )}

            {/* Header & Search */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl text-[#1F1D1B] leading-tight">
                  {activeCategoryLabel}
                </h1>
                <p className="text-xs sm:text-sm text-[#736D65] mt-1">
                  Frontend references organized by purpose, repository, live URL,
                  and notes.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#736D65]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search purpose, URL, notes..."
                  aria-label="Search inspirations"
                  className="skeuo-recessed w-full rounded-[var(--radius-control)] pl-10 pr-9 py-2 text-xs sm:text-sm text-[#1F1D1B] placeholder:text-[#736D65]/75 focus:outline-none focus:ring-2 focus:ring-[#2C2623]/25"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Inspiration Directory Table / Cards */}
            <InspirationTable
              items={filteredItems}
              categories={categories}
              onEdit={handleOpenEdit}
              onDelete={handleRequestDelete}
              onAddNew={handleOpenAdd}
              hasActiveFilters={
                selectedCategory !== "all" || searchQuery.trim().length > 0
              }
              onClearFilters={handleClearFilters}
            />
          </section>
        </main>
      </div>

      <InspirationModal
        isOpen={isModalOpen}
        editingItem={editingItem}
        categories={categories}
        defaultCategory={defaultModalCategory}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />

      <CategoryModal
        isOpen={isCategoryModalOpen}
        categories={categories}
        onClose={() => setIsCategoryModalOpen(false)}
        onCreate={handleCreateCategory}
        onRename={handleRenameCategory}
        onDelete={handleDeleteCategory}
      />

      <ConfirmDeleteModal
        isOpen={deletingItem !== null}
        title="Delete Inspiration"
        itemName={deletingItem?.purpose ?? ""}
        onCancel={() => setDeletingItem(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
